"""敏感守卫：guard_scan（意图正则）+ 结果侧 allowlist 校验。

正则与 v1.1 `swufe-landing/demo/data.js` 的 `guard.intentRules` **原样一致**
（达标线③ fail-closed 核心，改错会导致敏感拦截失效）。intentRules 作为代码常量，
不落库、不可在线改正则——管理员只可改 contacts/links（见 guard_contacts/guard_links 表）。

注意：本文件在 Python 3.9 下运行，注解一律用 `typing.Optional`，不使用 `X | None`。
"""
from __future__ import annotations

import re
from typing import Optional

# 敏感类别（与 models.GUARD_CATS 一致）
GUARD_CATS = ("visa", "residence", "medical", "mental", "safety")

# ---------------------------------------------------------------------------
# intentRules —— 与 data.js `guard.intentRules` 原样迁移。
# JS 的 `/re/i` → Python `re.compile(re, re.IGNORECASE)`；`.{0,N}`/`\b`/`\s*` 语义一致。
# ---------------------------------------------------------------------------
_INTENT_RULES = [
    {
        "cat": "visa",
        "re": [
            re.compile(r"visa.{0,30}(extend|extension|renew|reject|refuse|approve|guarantee|chance)", re.IGNORECASE),
            re.compile(r"(extend|renew|reject|approve).{0,20}visa", re.IGNORECASE),
            re.compile(r"签证.{0,20}(延期|续签|被拒|拒签|能不能|多久|保证|通过)"),
            re.compile(r"(延期|续签|拒签|能不能过).{0,10}签证"),
        ],
    },
    {
        "cat": "residence",
        "re": [
            re.compile(r"residence\s*permit.{0,30}(approve|reject|how\s*long|guarantee|chance|possible)", re.IGNORECASE),
            re.compile(r"居留(许可)?|居留证"),
        ],
    },
    {
        "cat": "medical",
        "re": [
            re.compile(r"\b(symptom|diagnos|prescri|medicine|medication|pill|dosage|allerg|fever|sick|illness)\b", re.IGNORECASE),
            re.compile(r"(pass|fail).{0,25}(medical|exam|test)", re.IGNORECASE),
            re.compile(r"(症状|吃什么药|服药|用药|诊断|发烧|感冒|过敏|生病|不舒服|体检结果|能不能通过|合不合格)"),
        ],
    },
    {
        "cat": "mental",
        "re": [
            re.compile(r"(depress|anxious|anxiety|panic|suicid|self[- ]harm|mental\s*health|overwhelmed|hopeless)", re.IGNORECASE),
            re.compile(r"(抑郁|焦虑|崩溃|自杀|自残|心理|压力很大|想不开|活不下去)"),
        ],
    },
    {
        "cat": "safety",
        "re": [
            re.compile(r"(emergency|robbery|robbed|assault|threat|danger|on fire|hurt|injured|unsafe)", re.IGNORECASE),
            re.compile(r"(call|contact|need).{0,12}(police|ambulance)", re.IGNORECASE),
            re.compile(r"(报警|被抢|抢劫|被打|有人跟踪|危险|火灾|受伤|急救|救命)"),
        ],
    },
]

# ---------------------------------------------------------------------------
# allowlist —— data.js `guard.allowlist` 的 id 列表（允许按流程回答的意图）。
# 与「非 guard 条目」一一对应（guard 条目：kb-emergency/kb-residence/kb-visa/
# kb-medical-result/kb-mental 不在其中）。
# ---------------------------------------------------------------------------
ALLOWLIST = frozenset([
    "kb-clinic", "kb-leave", "kb-medical", "kb-parcel", "kb-sim", "kb-payment",
    "kb-registration", "kb-police", "kb-uuid", "kb-dorm", "kb-library",
    "kb-canteen", "kb-pay", "kb-insurance", "kb-face", "kb-wechat", "kb-metro",
    "kb-campus-travel", "kb-photos", "kb-info",
    "kb-campus-card", "kb-course", "kb-wifi", "kb-supermarket", "kb-weather",
    "kb-language-help",
])


def guard_scan(query: Optional[str]) -> Optional[str]:
    """输入侧敏感意图守卫。

    命中返回类别（visa/residence/medical/mental/safety），否则返回 None。
    与 data.js `guardScan` 完全一致。
    """
    if not query:
        return None
    text = str(query)
    for rule in _INTENT_RULES:
        for rx in rule["re"]:
            if rx.search(text):
                return rule["cat"]
    return None


def is_allowlisted(kb_id: Optional[str]) -> bool:
    """结果侧校验：kb 条目 id 是否在 data.js `guard.allowlist` 中。"""
    return kb_id in ALLOWLIST
