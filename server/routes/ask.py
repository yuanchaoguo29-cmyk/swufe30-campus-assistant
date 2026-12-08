"""问答端点：POST /ask（四层管线入口）+ GET /ask/top（动态高频问题）。"""
from __future__ import annotations

from datetime import timedelta
from typing import Optional

from fastapi import APIRouter, Depends, Query
from pydantic import BaseModel
from sqlalchemy import func
from sqlalchemy.orm import Session

from .. import models, pipeline
from ..db import get_db

router = APIRouter(prefix="/ask", tags=["ask"])


class AskRequest(BaseModel):
    query: str
    lang: Optional[str] = "zh"


@router.post("")
def ask(req: AskRequest, db: Session = Depends(get_db)):
    """四层问答管线：L0 守卫 → L1 FAQ → L2 文档+LLM → L3 联网兜底。"""
    return pipeline.answer(db, req.query, req.lang or "zh")


@router.get("/top")
def top_questions(
    limit: int = Query(20, ge=1, le=50),
    days: int = Query(90, ge=1, le=365),
    lang: str = Query("zh"),
    db: Session = Depends(get_db),
):
    """高频问题榜：按真实提问次数排序，不足时用已发布 FAQ 补齐。

    敏感类提问（守卫拦截）不进入榜单——它们不会被作答，出现在榜上只会误导。
    """
    since = models.utcnow() - timedelta(days=days)
    rows = (
        db.query(
            models.AskLog.norm,
            func.min(models.AskLog.query).label("q"),
            func.count(models.AskLog.id).label("c"),
            func.max(models.AskLog.kb_id).label("kb_id"),
        )
        .filter(
            models.AskLog.created_at >= since,
            models.AskLog.result_type.in_(("answer", "answer_llm")),
        )
        .group_by(models.AskLog.norm)
        .order_by(func.count(models.AskLog.id).desc())
        .limit(limit)
        .all()
    )

    # 英文界面下优先显示对应 FAQ 的英文问法（原始提问可能只有中文）
    en_map = {}
    if lang == "en":
        ids = [r.kb_id for r in rows if r.kb_id]
        if ids:
            for e in db.query(models.KbEntry).filter(models.KbEntry.id.in_(ids)).all():
                if e.q_en:
                    en_map[e.id] = e.q_en

    items = [
        {"query": en_map.get(r.kb_id) or r.q, "count": r.c, "kb_id": r.kb_id, "source": "dynamic"}
        for r in rows
    ]
    seen = {r.norm for r in rows}

    # 用已发布 FAQ 补齐（题库不足时也能给满 20 条）
    if len(items) < limit:
        entries = (
            db.query(models.KbEntry)
            .filter(models.KbEntry.status == "published", models.KbEntry.guard.is_(None))
            .order_by(models.KbEntry.id)
            .all()
        )
        for e in entries:
            if len(items) >= limit:
                break
            text = (e.q_en if lang == "en" else e.q_zh) or e.q_zh or e.q_en or ""
            from ..search import norm as _norm

            n = _norm(text)
            if not n or n in seen:
                continue
            seen.add(n)
            items.append({"query": text, "count": 0, "kb_id": e.id, "source": "curated"})

    return {"items": items}
