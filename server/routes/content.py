"""只读内容接口：地点、中文卡、敏感守卫转介元数据（登录即可访问）。"""
from __future__ import annotations

import json
from typing import Optional

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from .. import content, models
from ..auth import get_current_user
from ..db import get_db

router = APIRouter(tags=["content"])


def _loads(s: Optional[str], default):
    if not s:
        return default
    try:
        return json.loads(s)
    except (ValueError, TypeError):
        return default


def _bi(zh: Optional[str], en: Optional[str]) -> dict:
    return {"zh": zh or "", "en": en or ""}


@router.get("/places")
def list_places(db: Session = Depends(get_db)):
    places = db.query(models.Place).order_by(models.Place.id).all()
    out = []
    for p in places:
        out.append({
            "id": p.id,
            "campus": p.campus,
            "coords": {"x": p.coords_x, "y": p.coords_y} if p.coords_x is not None else None,
            "name": _bi(p.name_zh, p.name_en),
            "hours": _bi(p.hours_zh, p.hours_en) if p.hours_zh else None,
            "phone": p.phone or "",
            "mapQuery": p.map_query or "",
            "tips": _loads(p.tips, []),
            "taskIds": _loads(p.task_ids, []),
        })
    return {"places": out}


@router.get("/phrases")
def list_phrases(db: Session = Depends(get_db)):
    phrases = db.query(models.Phrase).order_by(models.Phrase.id).all()
    return {"phrases": [
        {
            "id": p.id,
            "placeId": p.place_id,
            "taskId": p.task_id,
            "zh": p.zh,
            "pinyin": p.pinyin or "",
            "en": p.en,
        }
        for p in phrases
    ]}


@router.get("/guides")
def list_guides():
    """图文办事指引（源自学校官方 PDF，静态内容）。"""
    return {"guides": content.GUIDES}


@router.get("/guard/meta")
def guard_meta(db: Session = Depends(get_db)):
    """敏感转介卡渲染所需的联系人 + 官方链接，按类别分组。"""
    contacts: dict[str, list] = {}
    for c in db.query(models.GuardContact).order_by(models.GuardContact.category, models.GuardContact.sort_order):
        contacts.setdefault(c.category, []).append({
            "name": _bi(c.name_zh, c.name_en),
            "phone": c.phone or "",
            "office": _bi(c.office_zh, c.office_en) if c.office_zh else None,
            "pending": bool(c.pending),
        })

    links: dict[str, list] = {}
    for l in db.query(models.GuardLink).order_by(models.GuardLink.category, models.GuardLink.sort_order):
        links.setdefault(l.category, []).append({
            "label": _bi(l.label_zh, l.label_en),
            "href": l.href,
        })

    return {"contacts": contacts, "links": links}
