"""Nâng một tài khoản đã đăng ký thành quản trị viên.
Chạy: python -m app.make_admin email@example.com"""
import sys

from sqlalchemy import update

from app.config import get_settings
from app.database import make_engine
from app.models import User


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit("Cách dùng: python -m app.make_admin <email>")
    email = sys.argv[1].strip().lower()
    with make_engine(get_settings().database_url).begin() as connection:
        changed = connection.execute(
            update(User).where(User.email == email).values(role="admin"))
    if changed.rowcount == 0:
        sys.exit("Không tìm thấy tài khoản này")
    print("Đã nâng quyền", email)


if __name__ == "__main__":
    main()
