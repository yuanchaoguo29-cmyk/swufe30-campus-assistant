"""Precise masks approved for the supplied study-certificate workbook screenshots."""
import io
import zipfile
from PIL import Image, ImageDraw
# Fractions of displayed dimensions, preserving operation buttons and annotations.
BOXES = {
 3: [(0.575,.38,.664,.56)],
 4: [(.037,.485,.174,.56),(.128,.642,.18,.68)],
 6: [(.292,.342,.43,.38),(.503,.46,.654,.50),(.291,.595,.379,.765)],
 7: [(.798,.018,.863,.065)],
 8: [(.797,.055,.865,.11)],
 9: [(.18,.205,.24,.245),(.295,.157,.707,.241),(.175,.615,.415,.74)],
 10:[(.798,.105,.866,.15),(.517,.535,.637,.588)],
 11:[(.798,.1,.867,.145)],
 12:[(.928,.134,.965,.175)],
}
def redact(path, index):
    if index not in BOXES:
        return
    with Image.open(path) as image:
        image=image.convert("RGB")
        draw=ImageDraw.Draw(image)
        for x1,y1,x2,y2 in BOXES[index]:
            draw.rectangle((int(x1*image.width),int(y1*image.height),
                            int(x2*image.width),int(y2*image.height)),fill="black")
        image.save(path,quality=91)
def rewrite_workbook(source, replacements):
    output=io.BytesIO()
    with zipfile.ZipFile(source) as old, zipfile.ZipFile(output,"w",zipfile.ZIP_DEFLATED) as new:
        import hashlib
        for entry in old.infolist():
            data=old.read(entry.filename)
            if entry.filename.startswith("xl/media/"):
                replacement=replacements.get(hashlib.sha256(data).hexdigest())
                if replacement:
                    with Image.open(replacement) as image:
                        buffer=io.BytesIO()
                        image.save(buffer,format="PNG")
                        data=buffer.getvalue()
            new.writestr(entry,data)
    source.write_bytes(output.getvalue())

