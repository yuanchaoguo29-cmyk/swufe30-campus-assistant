"""Answer only from supplied materials or a strong sourced FAQ match."""
import json
import re
from . import library, search
def answer(db, query, lang="zh"):
    lang = "en" if lang == "en" else "zh"
    query = (query or "").strip()
    if not query or len(query) > 500:
        return {"type": "unknown", "answer": "不知道，请简短描述你要办理的事项。" if lang == "zh" else "I don't know. Please briefly describe the procedure you need."}
    unsupported = re.search(r"我的.*(学号是多少|成绩是多少|密码|护照号|保单号)|保险.*(赔|多少钱|多少元)|my (password|student id|policy number)", query.lower())
    if query and not unsupported:
        material = library.answer(query, lang)
        if material:
            return material
        results = search.search_kb(db, query)
        if results:
            entry = results[0]["entry"]
            if (results[0]["score"] >= search.HIT_SCORE and
                    search.is_solid_hit(db, query, entry) and not entry.guard and entry.source_doc):
                return {"type": "answer", "entry": {
                    "id": entry.id, "q": {"zh": entry.q_zh, "en": entry.q_en},
                    "a": {"zh": entry.a_zh, "en": entry.a_en},
                    "source": {"doc": entry.source_doc, "page": entry.source_page or ""}
                }, "related": []}
    return {"type": "unknown", "answer": "不知道，现有资料中没有找到答案。" if lang == "zh"
            else "I don't know. I couldn't find an answer in the available materials."}

