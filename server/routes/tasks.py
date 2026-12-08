"""任务清单 + 学生进度 + 用户画像（student/peer 端核心）。"""
from __future__ import annotations

import json
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from .. import models
from ..auth import get_current_user
from ..db import get_db
from ..models import utcnow

router = APIRouter(tags=["tasks"])


def _loads(s: Optional[str], default):
    if not s:
        return default
    try:
        return json.loads(s)
    except (ValueError, TypeError):
        return default


def _bi(zh: Optional[str], en: Optional[str]) -> dict:
    return {"zh": zh or "", "en": en or ""}


def to_task(t: models.Task) -> dict:
    return {
        "id": t.id,
        "title": _bi(t.title_zh, t.title_en),
        "summary": _bi(t.summary_zh, t.summary_en),
        "phase": t.phase,
        "deadline": {"from": t.deadline_from, "days": t.deadline_days} if t.deadline_from else None,
        "requires": _loads(t.requires, []),
        "placeIds": _loads(t.place_ids, []),
        "kbIds": _loads(t.kb_ids, []),
        "steps": _loads(t.steps, []),
        "importance": t.importance,
        "urgency": t.urgency,
        "guard": t.guard,
        "source": {
            "doc": t.source_doc or "",
            "page": t.source_page or "",
            "verifiedBy": t.source_verified_by or "",
            "verifiedAt": t.source_verified_at or "",
        },
    }


@router.get("/tasks")
def list_tasks(db: Session = Depends(get_db)):
    tasks = db.query(models.Task).order_by(models.Task.sort_order, models.Task.id).all()
    return {"tasks": [to_task(t) for t in tasks]}


@router.get("/tasks/{task_id}")
def get_task(task_id: str, db: Session = Depends(get_db)):
    t = db.get(models.Task, task_id)
    if t is None:
        raise HTTPException(status_code=404, detail="任务不存在")
    return to_task(t)


