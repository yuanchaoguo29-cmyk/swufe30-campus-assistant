"""L2 文档检索：SQLite FTS5 在已审核文档分块中取 top-5。

FTS5 默认 unicode61 分词器对中文切分弱（连续 CJK 视为一个 token），故：
- 主路径：FTS5 MATCH 查询（英文 token 有效）。
- 中文兜底：当 FTS 无结果时，对 doc_chunks.content 做 LIKE 子串扫描（docs/05 风险项已说明）。
"""
from __future__ import annotations

import re
from typing import Any, Dict, List, Optional

from sqlalchemy import text

from . import search


def _fts_terms(query: str) -> List[str]:
    """从 query 提取可用于 FTS5 MATCH 的英文 token（去除停用词）。"""
    tokens = search.tokenize(query)
    return [t for t in tokens if re.fullmatch(r"[a-z0-9]+", t)]


def _safe_fts_query(query: str) -> Optional[str]:
    """构造 FTS5 MATCH 表达式：`"token" OR "token"`（每个 token 加引号，规避特殊字符）。"""
    terms = _fts_terms(query)
    if not terms:
        return None
    return " OR ".join('"' + t.replace('"', '""') + '"' for t in terms)


def retrieve(db, query: str, limit: int = 5) -> List[Dict[str, Any]]:
    """在 approved 文档分块中检索，返回 top-{limit} 分块。

    :return: ``[{"chunk_id", "document_id", "filename", "content", "page"}, ...]``
    """
    if not query or not query.strip():
        return []

    results: List[Dict[str, Any]] = []

    fts_q = _safe_fts_query(query)
    if fts_q:
        try:
            rows = db.execute(
                text(
                    """
                    SELECT c.id AS chunk_id, c.document_id, d.filename, c.content, c.page
                    FROM doc_chunks_fts f
                    JOIN doc_chunks c ON c.id = f.chunk_id
                    JOIN documents d ON d.id = c.document_id
                    WHERE doc_chunks_fts MATCH :q AND d.status = 'approved'
                    ORDER BY rank
                    LIMIT :lim
                    """
                ),
                {"q": fts_q, "lim": limit},
            ).fetchall()
            results = [_row_to_dict(r) for r in rows]
        except Exception:
            # FTS 语法异常时降级，不抛错
            results = []

    # 中文/无英文 token 兜底：LIKE 扫描（含中文 bigram 子串命中加分排序）
    if not results:
        results = _like_fallback(db, query, limit)

    return results[:limit]


def _row_to_dict(row) -> Dict[str, Any]:
    return {
        "chunk_id": row[0],
        "document_id": row[1],
        "filename": row[2],
        "content": row[3],
        "page": row[4],
    }


def _like_fallback(db, query: str, limit: int) -> List[Dict[str, Any]]:
    """FTS 无结果时，对 approved 分块做子串扫描（中文 bigram 命中数作为排序分）。"""
    qn = search.norm(query)
    q_bi = search.bigrams(query)
    if not qn:
        return []

    rows = db.execute(
        text(
            """
            SELECT c.id AS chunk_id, c.document_id, d.filename, c.content, c.page
            FROM doc_chunks c
            JOIN documents d ON d.id = c.document_id
            WHERE d.status = 'approved'
            """
        )
    ).fetchall()

    scored: List[Dict[str, Any]] = []
    for r in rows:
        content = r[3] or ""
        content_norm = search.norm(content)
        # 命中得分：整段子串 + 中文 bigram 命中数
        hit = 0
        if qn and qn in content_norm:
            hit += 100
        for b in q_bi:
            if b in content_norm:
                hit += 1
        if hit > 0:
            d = _row_to_dict(r)
            d["_hit"] = hit
            scored.append(d)

    scored.sort(key=lambda x: -x["_hit"])
    for d in scored:
        d.pop("_hit", None)
    return scored[:limit]
