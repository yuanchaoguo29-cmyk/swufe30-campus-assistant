"""L1 本地 FAQ 检索：复刻 v1.1 `demo/app.js` 的 searchKb 打分算法。

评分规则（与原版逐条一致）：
- alias 精确命中 = 18
- alias 包含（双向，query 长度 ≥2）= 13
- 标题子串 zh = 11 / en = 10
- 英文 token 命中 ×3（封顶 12）
- 中文 bigram 命中 ×2（封顶 14）

阈值：score ≥ 11 视为命中，score ≥ 7 视为相关（沿用 docs/05 第 5 节）。
"""
from __future__ import annotations

import json
import re
from typing import Any, Dict, List, Optional

from .models import KbEntry

# 与 app.js `STOP` 原样一致
STOP = {
    "the", "a", "an", "to", "of", "in", "on", "for", "is", "are", "do", "does",
    "i", "my", "how", "where", "what", "when", "can", "and", "at", "it", "this",
    "that", "with", "be", "you", "we", "me", "from", "get", "got", "need",
    "should", "there", "here", "about", "which", "will", "if", "not", "have",
    "has", "was", "were", "but", "or", "so", "as", "by", "up", "out", "all",
    "any", "just", "than", "then", "them", "they", "their", "its", "it's",
    "am", "been", "being",
}

# 与 app.js `norm` 原样一致（去空白 + 标点）
_NORM_RE = re.compile(r"""[\s,，。！？?!、.;:：'"“”‘’()（）\-_/\\]+""")


def norm(s: Optional[str]) -> str:
    return _NORM_RE.sub("", str(s or "").lower())


def tokenize(s: Optional[str]) -> List[str]:
    return [
        w for w in re.split(r"[^a-z0-9]+", str(s or "").lower())
        if len(w) > 1 and w not in STOP
    ]


# 校名等在几乎所有提问里都可能出现，匹配前先剔除，避免稀释覆盖率
_SCHOOL_RE = re.compile(r"西南财经大学|西南财大|西财|swufe", re.IGNORECASE)


def strip_school(s: Optional[str]) -> str:
    """去掉「西南财经大学/西财/SWUFE」等校名，返回用于匹配的 query。"""
    return _SCHOOL_RE.sub("", str(s or "")).strip()


def bigrams(s: Optional[str]) -> List[str]:
    cjk = re.sub(r"[^一-龥]", "", str(s or ""))
    return [cjk[i:i + 2] for i in range(len(cjk) - 1)]


def _json_list(raw: Optional[str]) -> List[str]:
    if not raw:
        return []
    try:
        val = json.loads(raw)
        return val if isinstance(val, list) else []
    except (TypeError, ValueError):
        return []


def score_entry(query: str, entry: KbEntry) -> int:
    """对单条 kb 条目打分（复刻 app.js searchKb 的打分主体）。"""
    qn = norm(query)
    q_tokens = tokenize(query)
    q_bi = bigrams(query)
    q_bi_set = set(q_bi)

    aliases = _json_list(entry.aliases)
    keywords = _json_list(entry.keywords)

    zh_text = " ".join([entry.q_zh or "", entry.a_zh or ""] + aliases + keywords)
    en_text = " ".join([entry.q_en or "", entry.a_en or ""] + aliases + keywords).lower()
    zh_norm = norm(zh_text)
    en_norm = norm(en_text)

    s = 0

    # alias exact-ish
    for a in aliases:
        an = norm(a)
        if not an:
            continue
        if qn == an:
            s = max(s, 18)
        elif an in qn or (qn in an and len(qn) >= 2):
            s = max(s, 13)

    # title substring
    if len(qn) >= 2 and qn in zh_norm:
        s = max(s, 11)
    if len(qn) >= 3 and qn in en_norm:
        s = max(s, 10)

    # english token overlap
    hits = 0
    for w in q_tokens:
        if w in en_norm:
            hits += 1
    s += min(12, hits * 3)

    # chinese bigram overlap
    b_hits = 0
    for b in q_bi:
        if b in zh_norm:
            b_hits += 1
    s += min(14, b_hits * 2)

    return s


def _exact_rank(query: str, entry: KbEntry) -> int:
    """平分时的次级排序：0=题目精确命中，1=题目包含 query，2=其他。

    不影响打分（保留 v1.1 打分原样），仅让「题目完全一致」的条目在平分时优先。
    """
    qn = norm(query)
    q_zh = norm(entry.q_zh)
    q_en = norm(entry.q_en)
    if qn and (qn == q_zh or qn == q_en):
        return 0
    if qn and (qn in q_zh or qn in q_en):
        return 1
    return 2


def search_kb(db, query: str) -> List[Dict[str, Any]]:
    """对 status=published 的 kb_entries 打分，返回按 score 降序的列表。

    返回：``[{"entry": KbEntry, "score": int}, ...]``
    """
    entries = db.query(KbEntry).filter(KbEntry.status == "published").all()
    scored = [{"entry": e, "score": score_entry(query, e)} for e in entries]
    scored.sort(key=lambda x: (-x["score"], _exact_rank(query, x["entry"])))
    return scored


# 阈值常量（沿用 docs/05 第 5 节）
HIT_SCORE = 11      # score ≥ 11 视为命中
RELATED_SCORE = 7   # score ≥ 7 视为相关

# 标题/别名覆盖率阈值：query 的 bigram 至少 60% 出现在条目标题侧
TITLE_COVERAGE = 0.6


def _title_side(entry: KbEntry) -> str:
    """条目标题侧文本：q_zh/q_en + aliases + keywords（不含答案正文）。

    不含答案正文，是因为正文顺带提到的词（如某条答案里提了「光华校区」）
    会让不相关的问题误命中——这正是「答非所问」的根源。
    """
    aliases = _json_list(entry.aliases)
    keywords = _json_list(entry.keywords)
    return norm(" ".join([entry.q_zh or "", entry.q_en or ""] + aliases + keywords))


def _title_side_raw(entry: KbEntry) -> str:
    """标题侧原文（保留空格，供英文 token 匹配用）。"""
    aliases = _json_list(entry.aliases)
    keywords = _json_list(entry.keywords)
    return " ".join([entry.q_zh or "", entry.q_en or ""] + aliases + keywords)


def _corpus_bigrams(db) -> set:
    """已发布条目标题侧出现过的所有中文 bigram（用于过滤 query 里的生词）。"""
    out = set()
    for e in db.query(KbEntry).filter(KbEntry.status == "published").all():
        out.update(bigrams(_title_side(e)))
    return out


def is_solid_hit(db, query: str, entry: KbEntry) -> bool:
    """二次校验：分数过线（≥ HIT_SCORE）后，判断是否「确实问的是这条」。

    规则：
    1. 别名精确命中，或 query 本身包含在别名里；
    2. query 被别名包含且别名占 query 一半以上（避免短别名「食堂」命中
       「光华校区食堂在哪」这种长问句）；
    3. query 作为子串出现在标题侧；
    4. 中文 bigram 覆盖率 ≥ TITLE_COVERAGE（至少 2 个 bigram 命中）；
    5. 无中文的英文 query 沿用原打分（token 重叠已在打分里体现）。
    """
    qn = norm(query)
    if len(qn) < 2:
        return False

    for a in _json_list(entry.aliases):
        an = norm(a)
        if not an:
            continue
        if qn == an:
            return True
        if qn in an:
            return True
        if an in qn and len(an) >= 0.5 * len(qn):
            return True

    title = _title_side(entry)
    if qn in title:
        return True

    has_cjk = any("一" <= ch <= "鿿" for ch in query or "")
    if not has_cjk:
        # 英文：query 的有效 token 至少要 60% 出现在标题侧（题目/别名/关键词），
        # 否则按「不确定」处理，交给 L2/L3。只靠打分会让 card / library 这类
        # 泛词轻松过线，把英文问题全部困在 L1，永远走不到联网检索。
        q_tokens = tokenize(query)
        if not q_tokens:
            return False
        title_tokens = set(tokenize(_title_side_raw(entry)))
        hit_tokens = [t for t in q_tokens if t in title_tokens]
        if len(q_tokens) == 1:
            return bool(hit_tokens)
        return len(hit_tokens) >= 2 and len(hit_tokens) / len(q_tokens) >= TITLE_COVERAGE

    # 覆盖率必须按 query 的全部 bigram 计算：只算语料里出现过的 bigram 会缩小分母，
    # 导致两个泛化 bigram（如「图书」「书馆」）就凑出 100% 覆盖率而误命中。
    qb = list(set(bigrams(query)))
    if len(qb) < 2:
        return False
    hit = [b for b in qb if b in title]
    return len(hit) >= 2 and len(hit) / len(qb) >= TITLE_COVERAGE
