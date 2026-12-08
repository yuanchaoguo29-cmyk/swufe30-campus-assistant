"""Counselor uploads publish directly to the local knowledge library."""
from pathlib import Path
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from fastapi.responses import FileResponse
from .. import library
from ..auth import require_role

router = APIRouter()
@router.get("/documents")
def list_documents(user=Depends(require_role("counselor"))):
    return [{"id": d["id"], "filename": d["filename"],
             "pages": len(d["sections"]),
             "images": sum(len(s["images"]) for s in d["sections"])}
            for d in library.documents()]

@router.post("/documents")
def upload_document(file: UploadFile = File(...), user=Depends(require_role("counselor"))):
    data = file.file.read(25 * 1024 * 1024 + 1)
    try:
        doc = library.ingest(file.filename or "document.txt", data)
    except Exception as exc:
        if isinstance(exc, ValueError):
            raise HTTPException(400, str(exc))
        raise HTTPException(400, "文件解析失败，请检查格式")
    return {"id": doc["id"], "filename": doc["filename"]}

@router.get("/materials/{doc_id}/{asset}")
def material(doc_id: str, asset: str):
    if len(doc_id) != 64 or any(c not in "0123456789abcdef" for c in doc_id):
        raise HTTPException(404)
    doc = next((d for d in library.documents() if d["id"] == doc_id), None)
    if doc is None:
        raise HTTPException(404)
    allowed = {doc["source"]} | {name for s in doc["sections"] for name in s["images"]}
    if asset not in allowed:
        raise HTTPException(404)
    path = library.library_dir() / doc_id / asset
    return FileResponse(path, filename=doc["filename"] if asset == doc["source"] else None,
                        headers={"X-Content-Type-Options": "nosniff"})

