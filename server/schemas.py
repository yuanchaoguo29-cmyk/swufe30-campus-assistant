"""Pydantic 请求/响应模型（按模块逐步扩充）。"""
from __future__ import annotations

from pydantic import BaseModel


class HealthResponse(BaseModel):
    status: str
    version: str
