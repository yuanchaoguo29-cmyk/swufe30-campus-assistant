"""数据库引擎、会话、建表（含 FTS5 虚拟表）。

引擎可重建（`create_engine_and_session`），供测试用临时 DB 隔离。
"""
from __future__ import annotations

from pathlib import Path

from sqlalchemy import create_engine, event, text
from sqlalchemy.orm import declarative_base, sessionmaker

from . import config

engine = None
SessionLocal = None
Base = declarative_base()


def create_engine_and_session(db_path=None) -> None:
    """(重)建引擎与会话工厂。测试传入临时 DB 路径以隔离。"""
    global engine, SessionLocal
    path = str(db_path) if db_path is not None else str(config.DB_PATH)

    e = create_engine(
        f"sqlite:///{path}",
        connect_args={"check_same_thread": False},
        future=True,
    )

    @event.listens_for(e, "connect")
    def _set_sqlite_pragma(dbapi_connection, connection_record):  # noqa: ANN001
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA foreign_keys=ON")
        cursor.execute("PRAGMA journal_mode=WAL")
        cursor.close()

    engine = e
    SessionLocal = sessionmaker(bind=e, autoflush=False, autocommit=False, future=True)


# 默认按 config 初始化
create_engine_and_session()


def get_db():
    """FastAPI 依赖：请求级会话。"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def _ensure_column(conn, table: str, col: str, ddl: str) -> None:
    """SQLite 轻量列迁移：create_all 不会给已存在的表补列。"""
    cols = [r[1] for r in conn.execute(text(f"PRAGMA table_info({table})"))]
    if col not in cols:
        conn.execute(text(ddl))


def init_db() -> None:
    """建表 + FTS5 虚拟表 + 轻量列迁移。幂等，启动时调用。"""
    config.ensure_dirs()
    from . import models  # noqa: F401  确保模型注册

    Base.metadata.create_all(bind=engine)

    with engine.begin() as conn:
        _ensure_column(conn, "invites", "email", "ALTER TABLE invites ADD COLUMN email VARCHAR(200)")
        _ensure_column(
            conn, "invites", "email_sent",
            "ALTER TABLE invites ADD COLUMN email_sent BOOLEAN NOT NULL DEFAULT 0",
        )
        _ensure_column(conn, "places", "map_query", "ALTER TABLE places ADD COLUMN map_query VARCHAR(255)")

        # FTS5 虚拟表（SQLAlchemy 不托管，用原生 SQL）
        conn.execute(text(
            """
            CREATE VIRTUAL TABLE IF NOT EXISTS doc_chunks_fts
            USING fts5(content, page, chunk_id UNINDEXED)
            """
        ))
