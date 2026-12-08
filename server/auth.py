"""认证基础设施：密码/JWT 工具 + 角色守卫依赖。

接口契约（backend-auth 队友在 routes/auth.py 中调用这些工具实现注册/登录）：
    hash_password(pw) / verify_password(pw, hashed)
    create_access_token(user) / decode_token(token)
    get_current_user 依赖、require_role(*roles) 依赖

注册/登录/登出/改密的路由逻辑放在 server/routes/auth.py（backend-auth 负责），
本文件只提供被复用的守卫与工具，不要在这里写路由。
"""
from __future__ import annotations

from datetime import datetime, timedelta

import bcrypt
import jwt
from fastapi import Depends, HTTPException, Request

from . import config, models
from .db import get_db


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(password: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode("utf-8"), hashed.encode("utf-8"))
    except (ValueError, TypeError):
        return False


def create_access_token(user: models.User) -> str:
    payload = {
        "sub": str(user.id),
        "role": user.role,
        "country": user.country or "",
        "exp": datetime.utcnow() + timedelta(minutes=config.JWT_EXPIRE_MINUTES),
    }
    return jwt.encode(payload, config.JWT_SECRET, algorithm=config.JWT_ALGORITHM)


def decode_token(token: str) -> dict:
    return jwt.decode(token, config.JWT_SECRET, algorithms=[config.JWT_ALGORITHM])


def get_current_user(request: Request, db=Depends(get_db)) -> models.User:
    """解析 Cookie JWT → 返回当前用户；未登录/失效/停用 → 401。"""
    token = request.cookies.get("swufe30_token")
    if not token:
        raise HTTPException(status_code=401, detail="未登录")
    try:
        payload = decode_token(token)
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="登录已失效，请重新登录")
    user = db.get(models.User, int(payload["sub"]))
    if user is None or not user.is_active or user.role != "counselor":
        raise HTTPException(status_code=401, detail="账号不存在或已停用")
    return user


def require_role(*roles: str):
    """角色守卫：角色不在允许列表 → 403。用法：Depends(require_role("counselor","admin"))。"""
    def _dep(user: models.User = Depends(get_current_user)) -> models.User:
        if user.role not in roles:
            raise HTTPException(status_code=403, detail="无权限")
        return user
    return _dep
