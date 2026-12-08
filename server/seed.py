"""幂等种子脚本：账号 + 邀请码 + 内容（kb/tasks/places/phrases/guard）。

运行：`.venv/bin/python -m server.seed`
已存在则跳过（幂等，可重复运行）。运行后打印账号清单（不含密码明文）。
"""
from __future__ import annotations

import json
import secrets
from typing import Any, Dict, List, Optional

import bcrypt

from . import content, db
from .models import (
    GuardContact,
    GuardLink,
    Invite,
    KbEntry,
    Phrase,
    Place,
    Task,
    User,
)

# 统一初始密码（首次登录强制改密）
SEED_PASSWORD = "Swufe30@2026"


def _hash(pw: str) -> str:
    return bcrypt.hashpw(pw.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")



def seed_accounts(session):
    # Old roles cannot sign in. Their historical foreign-key records remain intact.
    session.query(User).filter(User.role != "counselor").update({"is_active": False})
    if not session.query(User).filter(User.role == "counselor").first():
        import os
        session.add(User(username=os.environ.get("COUNSELOR_USERNAME", "辅导员1"),
                         password_hash=_hash(os.environ.get("COUNSELOR_PASSWORD", SEED_PASSWORD)),
                         role="counselor", must_change_password=True, is_active=True))
    session.commit()

def seed_kb(session) -> None:
    """注入 20 题 kb + 5 条守卫条目（status=published，is_seed_data）。"""
    all_entries = list(content.KB_ENTRIES) + list(content.GUARD_KB_ENTRIES)
    for e in all_entries:
        if session.query(KbEntry).filter(KbEntry.q_zh == e["q_zh"]).first():
            continue
        session.add(KbEntry(
            q_zh=e["q_zh"],
            q_en=e["q_en"],
            a_zh=e.get("a_zh", ""),
            a_en=e.get("a_en", ""),
            aliases=json.dumps(e.get("aliases", []), ensure_ascii=False),
            keywords=json.dumps(e.get("keywords", []), ensure_ascii=False),
            guard=e.get("guard"),
            task_id=e.get("task_id"),
            place_id=e.get("place_id"),
            country=None,
            source_doc=e.get("source_doc"),
            source_page=e.get("source_page"),
            source_verified_by=e.get("source_verified_by"),
            source_verified_at=e.get("source_verified_at"),
            status="published",
            is_seed_data=True,
        ))
    session.commit()


def seed_tasks(session) -> None:
    for t in content.TASKS:
        if session.get(Task, t["id"]):
            continue
        session.add(Task(
            id=t["id"],
            title_zh=t["title_zh"],
            title_en=t["title_en"],
            summary_zh=t.get("summary_zh"),
            summary_en=t.get("summary_en"),
            phase=t.get("phase"),
            deadline_from=t.get("deadline_from"),
            deadline_days=t.get("deadline_days"),
            requires=json.dumps(t.get("requires", []), ensure_ascii=False),
            place_ids=json.dumps(t.get("place_ids", []), ensure_ascii=False),
            kb_ids=json.dumps(t.get("kb_ids", []), ensure_ascii=False),
            steps=json.dumps(t.get("steps", []), ensure_ascii=False),
            importance=t.get("importance", 0),
            urgency=t.get("urgency", 0),
            guard=t.get("guard"),
            source_doc=t.get("source_doc"),
            source_page=t.get("source_page"),
            source_verified_by=t.get("source_verified_by"),
            source_verified_at=t.get("source_verified_at"),
            sort_order=content.TASKS.index(t),
            is_seed_data=True,
        ))
    session.commit()


def seed_places(session) -> None:
    for p in content.PLACES:
        existing = session.get(Place, p["id"])
        if existing is not None:
            # 回填：内容里新补的坐标 / 地图搜索词同步到已有行
            if existing.coords_x is None and p.get("coords_x") is not None:
                existing.coords_x = p.get("coords_x")
                existing.coords_y = p.get("coords_y")
                existing.campus = p["campus"]
            if not existing.map_query and p.get("map_query"):
                existing.map_query = p["map_query"]
            continue
        session.add(Place(
            id=p["id"],
            campus=p["campus"],
            name_zh=p["name_zh"],
            name_en=p["name_en"],
            coords_x=p.get("coords_x"),
            coords_y=p.get("coords_y"),
            category=p.get("category"),
            hours_zh=p.get("hours_zh"),
            hours_en=p.get("hours_en"),
            phone=p.get("phone"),
            map_query=p.get("map_query"),
            tips=json.dumps(p.get("tips", []), ensure_ascii=False),
            task_ids=json.dumps(p.get("task_ids", []), ensure_ascii=False),
            is_seed_data=True,
        ))
    session.commit()


def seed_phrases(session) -> None:
    for ph in content.PHRASES:
        if session.get(Phrase, ph["id"]):
            continue
        session.add(Phrase(
            id=ph["id"],
            place_id=ph.get("place_id"),
            task_id=ph.get("task_id"),
            zh=ph["zh"],
            pinyin=ph.get("pinyin"),
            en=ph["en"],
            is_seed_data=True,
        ))
    session.commit()


def seed_guard(session) -> None:
    for c in content.GUARD_CONTACTS:
        exists = (
            session.query(GuardContact)
            .filter(GuardContact.category == c["category"], GuardContact.name_zh == c["name_zh"])
            .first()
        )
        if exists:
            continue
        session.add(GuardContact(
            category=c["category"],
            name_zh=c["name_zh"],
            name_en=c["name_en"],
            phone=c.get("phone"),
            office_zh=c.get("office_zh"),
            office_en=c.get("office_en"),
            pending=bool(c.get("pending", False)),
            sort_order=c.get("sort_order", 0),
        ))
    for l in content.GUARD_LINKS:
        exists = (
            session.query(GuardLink)
            .filter(GuardLink.category == l["category"], GuardLink.href == l["href"])
            .first()
        )
        if exists:
            continue
        session.add(GuardLink(
            category=l["category"],
            label_zh=l["label_zh"],
            label_en=l["label_en"],
            href=l["href"],
            sort_order=l.get("sort_order", 0),
        ))
    session.commit()



def run():
    db.init_db()
    with db.SessionLocal() as session:
        seed_accounts(session)
        seed_kb(session)
        seed_tasks(session)
        seed_places(session)
        seed_phrases(session)
        seed_guard(session)
if __name__ == "__main__":
    run()
