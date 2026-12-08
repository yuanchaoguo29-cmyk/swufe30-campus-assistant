"""SQLAlchemy 模型：16 张 ORM 表（+1 张 FTS5 虚拟表在 db.py 用原生 SQL 建）。

JSON 字段统一存 TEXT，应用层 json.dumps/loads。
时间统一存 naive UTC（datetime.utcnow），展示层按 Asia/Shanghai 转换。
状态机跳转合法性在应用层（review.py）用白名单校验，DB 层不设 CHECK 以便演进。
"""
from __future__ import annotations

from datetime import datetime

from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
    UniqueConstraint,
)
from sqlalchemy.orm import relationship

from .db import Base


def utcnow() -> datetime:
    return datetime.utcnow()


# 角色
ROLES = ("counselor",)
# 内容状态机
KB_STATUSES = ("draft", "pending", "approved", "rejected", "published", "archived")
# 敏感类别
GUARD_CATS = ("visa", "residence", "medical", "mental", "safety")


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    username = Column(String(120), unique=True, nullable=False, index=True)  # 昵称
    password_hash = Column(String(255), nullable=False)
    role = Column(String(20), nullable=False, index=True)
    country = Column(String(80), nullable=True)  # student/peer 绑定国别
    is_seed_data = Column(Boolean, default=False, nullable=False)
    must_change_password = Column(Boolean, default=False, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow, nullable=False)


class Invite(Base):
    __tablename__ = "invites"

    id = Column(Integer, primary_key=True)
    code = Column(String(64), unique=True, nullable=False, index=True)
    role = Column(String(20), nullable=False)
    country = Column(String(80), nullable=True)
    email = Column(String(200), nullable=True)  # 收件人邮箱（批量/邮件发送时记录）
    email_sent = Column(Boolean, default=False, nullable=False)  # 邀请码邮件是否已成功发出
    max_uses = Column(Integer, default=1, nullable=False)
    used = Column(Integer, default=0, nullable=False)
    expires_at = Column(DateTime, nullable=True)
    created_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=utcnow, nullable=False)


class KbEntry(Base):
    __tablename__ = "kb_entries"

    id = Column(Integer, primary_key=True)
    q_zh = Column(String(500), nullable=False)
    q_en = Column(String(500), nullable=False)
    a_zh = Column(Text, nullable=True)  # 敏感条目为空
    a_en = Column(Text, nullable=True)
    aliases = Column(Text, default="[]", nullable=False)   # JSON 数组
    keywords = Column(Text, default="[]", nullable=False)  # JSON 数组
    guard = Column(String(20), nullable=True)  # NULL 或 visa/residence/medical/mental/safety
    task_id = Column(String(64), nullable=True)
    place_id = Column(String(64), nullable=True)
    country = Column(String(80), nullable=True)  # 朋辈补题所属国别（可空）
    source_doc = Column(String(255), nullable=True)
    source_page = Column(String(40), nullable=True)
    source_verified_by = Column(String(120), nullable=True)
    source_verified_at = Column(String(40), nullable=True)
    status = Column(String(20), default="draft", nullable=False, index=True)
    submitted_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    verified_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    verified_at = Column(DateTime, nullable=True)
    reject_reason = Column(Text, nullable=True)
    is_seed_data = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow, nullable=False)


class ContentVersion(Base):
    __tablename__ = "content_versions"

    id = Column(Integer, primary_key=True)
    kb_id = Column(Integer, ForeignKey("kb_entries.id"), nullable=False, index=True)
    changed_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    from_status = Column(String(20), nullable=True)
    to_status = Column(String(20), nullable=False)
    reason = Column(Text, nullable=True)
    payload = Column(Text, nullable=True)  # JSON 快照
    created_at = Column(DateTime, default=utcnow, nullable=False)


class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True)
    filename = Column(String(255), nullable=False)
    mime = Column(String(120), nullable=True)
    size = Column(Integer, default=0, nullable=False)
    uploaded_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    status = Column(String(20), default="pending", nullable=False, index=True)
    verified_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    verified_at = Column(DateTime, nullable=True)
    reject_reason = Column(Text, nullable=True)
    created_at = Column(DateTime, default=utcnow, nullable=False)


class DocChunk(Base):
    __tablename__ = "doc_chunks"

    id = Column(Integer, primary_key=True)
    document_id = Column(Integer, ForeignKey("documents.id"), nullable=False, index=True)
    chunk_index = Column(Integer, default=0, nullable=False)
    page = Column(String(40), nullable=True)
    content = Column(Text, nullable=False)


class UnresolvedQuestion(Base):
    __tablename__ = "unresolved_questions"

    id = Column(Integer, primary_key=True)
    question = Column(Text, nullable=False)
    language = Column(String(8), default="zh", nullable=False)
    country = Column(String(80), nullable=True)
    claimed_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    status = Column(String(20), default="open", nullable=False, index=True)  # open/claimed/resolved
    source = Column(String(20), default="l1_miss", nullable=False)  # l1_miss/l2_miss/l3
    created_at = Column(DateTime, default=utcnow, nullable=False)


class Task(Base):
    __tablename__ = "tasks"

    id = Column(String(64), primary_key=True)
    title_zh = Column(String(255), nullable=False)
    title_en = Column(String(255), nullable=False)
    summary_zh = Column(Text, nullable=True)
    summary_en = Column(Text, nullable=True)
    phase = Column(String(20), nullable=True)  # pre/day1/week1/month1/asneeded
    deadline_from = Column(String(20), nullable=True)  # landing/registration
    deadline_days = Column(Integer, nullable=True)
    requires = Column(Text, default="[]", nullable=False)   # JSON
    place_ids = Column(Text, default="[]", nullable=False)  # JSON
    kb_ids = Column(Text, default="[]", nullable=False)     # JSON
    steps = Column(Text, default="[]", nullable=False)      # JSON
    importance = Column(Integer, default=0, nullable=False)
    urgency = Column(Integer, default=0, nullable=False)
    guard = Column(String(20), nullable=True)
    source_doc = Column(String(255), nullable=True)
    source_page = Column(String(40), nullable=True)
    source_verified_by = Column(String(120), nullable=True)
    source_verified_at = Column(String(40), nullable=True)
    sort_order = Column(Integer, default=0, nullable=False)
    is_seed_data = Column(Boolean, default=False, nullable=False)


class Place(Base):
    __tablename__ = "places"

    id = Column(String(64), primary_key=True)
    campus = Column(String(20), nullable=False)  # liulin/guanghua/offcampus
    name_zh = Column(String(255), nullable=False)
    name_en = Column(String(255), nullable=False)
    coords_x = Column(Float, nullable=True)  # NULL = 校外/无坐标
    coords_y = Column(Float, nullable=True)
    category = Column(String(40), nullable=True)
    hours_zh = Column(String(255), nullable=True)
    hours_en = Column(String(255), nullable=True)
    phone = Column(String(40), nullable=True)
    map_query = Column(String(255), nullable=True)  # 传给地图 App 的真实地名
    tips = Column(Text, default="[]", nullable=False)    # JSON
    task_ids = Column(Text, default="[]", nullable=False)  # JSON
    is_seed_data = Column(Boolean, default=False, nullable=False)


class Phrase(Base):
    __tablename__ = "phrases"

    id = Column(String(64), primary_key=True)
    place_id = Column(String(64), nullable=True)
    task_id = Column(String(64), nullable=True)
    zh = Column(Text, nullable=False)
    pinyin = Column(Text, nullable=True)
    en = Column(Text, nullable=False)
    is_seed_data = Column(Boolean, default=False, nullable=False)


class GuardContact(Base):
    __tablename__ = "guard_contacts"

    id = Column(Integer, primary_key=True)
    category = Column(String(20), nullable=False, index=True)
    name_zh = Column(String(255), nullable=False)
    name_en = Column(String(255), nullable=False)
    phone = Column(String(40), nullable=True)
    office_zh = Column(String(120), nullable=True)
    office_en = Column(String(120), nullable=True)
    pending = Column(Boolean, default=False, nullable=False)
    sort_order = Column(Integer, default=0, nullable=False)


class GuardLink(Base):
    __tablename__ = "guard_links"

    id = Column(Integer, primary_key=True)
    category = Column(String(20), nullable=False, index=True)
    label_zh = Column(String(255), nullable=False)
    label_en = Column(String(255), nullable=False)
    href = Column(String(500), nullable=False)
    sort_order = Column(Integer, default=0, nullable=False)


class Progress(Base):
    __tablename__ = "progress"
    __table_args__ = (UniqueConstraint("user_id", "task_id", "step_index", name="uq_progress_step"),)

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    task_id = Column(String(64), nullable=False, index=True)
    step_index = Column(Integer, nullable=False)
    status = Column(String(20), default="todo", nullable=False)  # todo/in_progress/done
    done_at = Column(DateTime, nullable=True)


class UserProfile(Base):
    __tablename__ = "user_profiles"

    user_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    landing_date = Column(String(20), nullable=True)  # ISO 日期 YYYY-MM-DD
    language = Column(String(8), default="zh", nullable=False)


class Note(Base):
    __tablename__ = "notes"

    id = Column(Integer, primary_key=True)
    place_id = Column(String(64), nullable=False, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    body = Column(Text, nullable=False)
    created_at = Column(DateTime, default=utcnow, nullable=False)


class AskLog(Base):
    __tablename__ = "ask_logs"

    id = Column(Integer, primary_key=True)
    query = Column(Text, nullable=False)          # 原始提问（展示用）
    norm = Column(String(300), nullable=False, index=True)  # 归一化后用于聚合
    lang = Column(String(8), default="zh", nullable=False)
    result_type = Column(String(20), nullable=True, index=True)  # guard/answer/answer_llm/reference/no_match
    kb_id = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=utcnow, nullable=False, index=True)


class AuditLog(Base):
    __tablename__ = "audit_log"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    action = Column(String(80), nullable=False, index=True)
    entity_type = Column(String(40), nullable=True)
    entity_id = Column(String(64), nullable=True)
    detail = Column(Text, nullable=True)  # JSON
    created_at = Column(DateTime, default=utcnow, nullable=False, index=True)
