from typing import Annotated

from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import User
from app.security import read_token

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")
DbSession = Annotated[Session, Depends(get_db)]


def get_current_user(db: DbSession, token: Annotated[str, Depends(oauth2_scheme)]) -> User:
    user_id = read_token(token)
    # Vai trò luôn đọc từ cơ sở dữ liệu, không tin vào nội dung token
    user = db.get(User, user_id) if user_id is not None else None
    if user is None:
        raise HTTPException(401, "Token không hợp lệ hoặc đã hết hạn",
                            headers={"WWW-Authenticate": "Bearer"})
    return user


CurrentUser = Annotated[User, Depends(get_current_user)]


def require_admin(user: CurrentUser) -> User:
    if user.role != "admin":
        raise HTTPException(403, "Chỉ quản trị viên được làm việc này")
    return user


AdminUser = Annotated[User, Depends(require_admin)]


class Page:
    """Tham số phân trang, tự kẹp về khoảng an toàn."""

    def __init__(self, limit: int = 20, offset: int = 0):
        self.limit = max(1, min(limit, 50))
        self.offset = max(0, offset)


PageParams = Annotated[Page, Depends()]
