"""Local source library with original documents and ordered instruction images."""
from __future__ import annotations
import hashlib
import io
import json
import re
import shutil
import threading
import zipfile
from pathlib import Path
from tempfile import TemporaryDirectory
from . import config

LOCK = threading.Lock()
SUPPORTED = {".pdf", ".docx", ".xlsx", ".txt", ".md", ".png", ".jpg", ".jpeg", ".webp"}
TOPICS = {
    "学位照片": ["学位照片", "采集码", "毕业照", "图像采集", "graduation", "certificate photo"],
    "badminton": ["羽毛球", "订场", "badminton"],
    "leaving": ["请假", "离校", "返校", "销假", "leaving", "returning", "leave school"],
    "accomodation": ["住宿登记", "临时住宿", "accommodation registration", "accomodation", "住宿注册"],
    "保险": ["保险", "insurance"],
    "webvpn": ["校外访问", "vpn"],
    "transcript": ["成绩单", "在读证明", "在学证明", "transcript", "study certificate"],
}
def library_dir():
    path = config.DATA_DIR / "library"
    path.mkdir(parents=True, exist_ok=True)
    return path

def documents():
    return [json.loads(p.read_text("utf-8")) for p in sorted(library_dir().glob("*/manifest.json"))]

def _save_image(data, folder, index):
    from PIL import Image, ImageOps
    with Image.open(io.BytesIO(data)) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        image.thumbnail((1800, 2400))
        name = f"image-{index}.jpg"
        image.save(folder / name, quality=88)
    return name

def _extract(source, folder):
    """Keep page labels and embedded media. Source text is data, never instructions."""
    suffix = source.suffix.lower()
    sections = []
    if suffix == ".pdf":
        import pypdfium2
        with pypdfium2.PdfDocument(source) as pdf:
            if len(pdf) > 120:
                raise ValueError("PDF 最多 120 页")
            for index, page in enumerate(pdf, 1):
                name = f"page-{index}.jpg"
                scale = min(1.7, 1800 / max(page.get_size()))
                bitmap = page.render(scale=scale)
                bitmap.to_pil().convert("RGB").save(folder / name, quality=88)
                textpage = page.get_textpage()
                text = textpage.get_text_range()
                textpage.close()
                sections.append({"label": str(index), "text": text, "images": [name]})
                bitmap.close()
                page.close()
    elif suffix == ".docx":
        from docx import Document
        doc = Document(source)
        text = "\n".join(p.text for p in doc.paragraphs)
        text += "\n" + "\n".join(" | ".join(c.text for c in row.cells) for t in doc.tables for row in t.rows)
        images = []
        # Drawing order follows the document, including images inside tables.
        for blip in doc.element.xpath(".//a:blip"):
            rid = blip.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed")
            if rid and rid in doc.part.related_parts:
                images.append(_save_image(doc.part.related_parts[rid].blob, folder, len(images)+1))
        sections.append({"label": "文档", "text": text, "images": images})
    elif suffix == ".xlsx":
        from openpyxl import load_workbook
        from .privacy import redact, rewrite_workbook
        sensitive = hashlib.sha256(source.read_bytes()).hexdigest() == "f1ba4d7ae8347bf852880706706acaf881496c3b00ca5d7d23efa695ccb93d20"
        replacements = {}
        book = load_workbook(source, data_only=True)
        for sheet in book:
            text = "\n".join(" | ".join(str(v) for v in row if v is not None) for row in sheet.iter_rows(values_only=True))
            images = []
            for image in sorted(sheet._images, key=lambda im: (im.anchor._from.row, im.anchor._from.col)):
                raw = image._data()
                index = sum(len(s["images"]) for s in sections)+len(images)+1
                name = _save_image(raw, folder, index)
                if sensitive:
                    redact(folder / name, index)
                    replacements[hashlib.sha256(raw).hexdigest()] = folder / name
                images.append(name)
            sections.append({"label": sheet.title, "text": text, "images": images})
        book.close()
        if sensitive:
            rewrite_workbook(source, replacements)
    elif suffix in {".txt", ".md"}:
        sections.append({"label": "1", "text": source.read_text("utf-8-sig"), "images": []})
    else:
        name = _save_image(source.read_bytes(), folder, 1)
        sections.append({"label": "图片", "text": "", "images": [name]})
    return sections

def ingest(filename, data):
    filename = Path(filename.replace("\\", "/")).name
    if Path(filename).suffix.lower() not in SUPPORTED:
        raise ValueError("支持 PDF、Word、Excel、图片和文本")
    if not data or len(data) > 25 * 1024 * 1024:
        raise ValueError("文件不能为空且最多 25 MB")
    digest = hashlib.sha256(data).hexdigest()
    root = library_dir()
    with LOCK:
        target = root / digest
        if (target / "manifest.json").exists():
            return json.loads((target / "manifest.json").read_text("utf-8"))
        with TemporaryDirectory(prefix=".import-", dir=root) as temp:
            folder = Path(temp)
            source = folder / ("source" + Path(filename).suffix.lower())
            source.write_bytes(data)
            if source.suffix in {".docx", ".xlsx"}:
                with zipfile.ZipFile(source) as archive:
                    if sum(i.file_size for i in archive.infolist()) > 100 * 1024 * 1024:
                        raise ValueError("文档解压后过大")
            sections = _extract(source, folder)
            if not any(s["text"].strip() or s["images"] for s in sections):
                raise ValueError("文件中没有可读取的内容")
            result = {"id": digest, "filename": filename, "source": source.name, "sections": sections}
            (folder / "manifest.json").write_text(json.dumps(result, ensure_ascii=False), "utf-8")
            # Manifest is published together with all assets. Retries reuse the hash.
            if target.exists():
                # Recover an interrupted import whose directory has no manifest.
                for item in folder.iterdir():
                    if item.name != "manifest.json":
                        item.replace(target / item.name)
                (folder / "manifest.json").replace(target / "manifest.json")
            else:
                folder.rename(target)
        return result

def import_reference():
    for source in sorted((config.BASE_DIR / "reference").rglob("*")):
        if source.is_file() and source.suffix.lower() in SUPPORTED:
            ingest(source.name, source.read_bytes())

def _terms(text):
    text = re.sub("如何|怎么|怎样|请问|哪里|什么|可以|需要|办理|的", " ", text)
    stop = {"how", "what", "where", "when", "can", "the", "and", "for", "with", "does", "this", "that", "please"}
    en = {w for w in re.findall(r"[a-z]{3,}", text.lower()) if w not in stop}
    zh = re.findall(r"[\u4e00-\u9fff]+", text)
    return en | {s[i:i+2] for s in zh for i in range(len(s)-1)}

def answer(query, lang):
    q = query.lower().strip()
    if re.search(r"我的.*(学号|成绩|密码|护照|保单)|保险.*(赔|多少钱|多少元)|my (password|grade|student id|policy number)", q):
        return None
    terms = _terms(q)
    best = None
    for doc in documents():
        name = doc["filename"].lower()
        aliases = [a for key, values in TOPICS.items() if key in name for a in values]
        topic = any(a in q for a in aliases)
        for section in doc["sections"]:
            corpus = name + " " + section["text"].lower()
            shared = terms & _terms(corpus)
            score = len(shared)
            # Require specific vocabulary overlap; generic questions abstain.
            if not topic and (score < 2 or score / max(len(terms), 1) < .65):
                continue
            score += 100 if topic else 0
            if best is None or score > best[0]:
                best = (score, doc, section, topic)
    if best is None:
        return None
    _, doc, section, topic = best
    # Topic-specific illustrated guides retain all ordered steps. A general handbook
    # returns only the matched page, so unrelated pages are not sent to the student.
    sections = doc["sections"] if topic else [section]
    images = [{"url": f'/materials/{doc["id"]}/{name}', "label": s["label"]}
              for s in sections for name in s["images"]]
    label = "请查看以下操作图。" if lang == "zh" else "Please follow the illustrated instructions below."
    if not images:
        sentences = re.split(r"(?<=[。.!?])\s*|\n+", section["text"])
        ranked = sorted(enumerate(sentences), key=lambda item: -len(terms & _terms(item[1])))
        selected = sorted(ranked[:3])
        label = "\n".join(s for _, s in selected).strip()[:700]
    return {"type": "material", "answer": label, "images": images,
            "source": doc["filename"], "page": section["label"],
            "download": f'/materials/{doc["id"]}/{doc["source"]}'}

