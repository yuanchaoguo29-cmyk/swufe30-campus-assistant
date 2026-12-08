"""Counselor sign-in, sign-out and password changes."""
from fastapi import APIRouter, Depends, HTTPException, Response
from pydantic import BaseModel
from sqlalchemy.orm import Session
from .. import config, models
from ..auth import create_access_token, get_current_user, hash_password, verify_password
from ..db import get_db
router = APIRouter(prefix="/auth")
class LoginRequest(BaseModel):
    username: str
    password: str
class ChangePasswordRequest(BaseModel):
    old_password: str
    new_password: str
def user_dict(user):
    return {"id": user.id, "username": user.username, "role": user.role,
            "must_change_password": user.must_change_password}
@router.post("/login")
def login(body: LoginRequest, response: Response, db: Session = Depends(get_db)):
    user = db.query(models.User).filter_by(username=body.username, role="counselor", is_active=True).first()
    if user is None or not verify_password(body.password, user.password_hash):
        raise HTTPException(401, "用户名或密码错误")
    response.set_cookie("swufe30_token", create_access_token(user), httponly=True,
                        samesite="lax", secure=config.COOKIE_SECURE, max_age=43200)
    return user_dict(user)
@router.get("/me")
def me(user=Depends(get_current_user)):
    return user_dict(user)
@router.post("/logout")
def logout(response: Response):
    response.delete_cookie("swufe30_token")
    return {"ok": True}
@router.post("/change-password")
def change_password(body: ChangePasswordRequest, user=Depends(get_current_user), db: Session=Depends(get_db)):
    if not verify_password(body.old_password, user.password_hash):
        raise HTTPException(400, "旧密码错误")
    if not 10 <= len(body.new_password.encode("utf-8")) <= 72:
        raise HTTPException(400, "新密码需为 10–72 字节")
    user.password_hash = hash_password(body.new_password)
    user.must_change_password = False
    db.commit()
    return {"ok": True}

