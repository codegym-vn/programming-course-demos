"""Chuẩn bị máy cá nhân: tạo .env (nếu chưa có) và nạp dữ liệu mẫu.
Chạy: python -m app.seed"""
import json
import secrets
from datetime import datetime
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import ENV_FILE, get_settings
from app.database import Base, make_engine
from app.models import Booking, Service, User
from app.security import ITERATIONS, hash_password

DATA_DIR = Path(__file__).resolve().parents[2] / "du-lieu"


def read_json(name: str) -> list[dict]:
    return json.loads((DATA_DIR / f"{name}.json").read_text(encoding="utf-8"))


def fill(db: Session, iterations: int = ITERATIONS) -> None:
    """Không gán id: để cơ sở dữ liệu tự đánh số từ 1 theo thứ tự trong tệp."""
    for u in read_json("nguoi_dung"):
        db.add(User(email=u["email"], full_name=u["full_name"], role=u["role"],
                    hashed_password=hash_password(u["password_demo"], iterations)))
        db.flush()
    for s in read_json("dich_vu"):
        fields = {k: v for k, v in s.items() if k != "id"}
        db.add(Service(**fields, name_key=s["name"].lower()))
        db.flush()
    for b in read_json("dat_lich"):
        db.add(Booking(service_id=b["service_id"], owner_id=b["owner_id"], status=b["status"],
                       start_at=datetime.fromisoformat(b["start_at"]),
                       end_at=datetime.fromisoformat(b["end_at"])))
        db.flush()
    db.commit()


def main() -> None:
    if not ENV_FILE.exists():
        ENV_FILE.write_text(f"SECRET_KEY={secrets.token_hex(32)}\n"
                            "DATABASE_URL=sqlite:///./saoviet.db\nTOKEN_MINUTES=60\n",
                            encoding="utf-8")
        print("Đã tạo .env với khoá bí mật ngẫu nhiên")
    engine = make_engine(get_settings().database_url)
    Base.metadata.create_all(engine)
    with Session(engine) as db:
        if db.scalar(select(User.id).limit(1)) is not None:
            print("Cơ sở dữ liệu đã có người dùng, không nạp thêm")
            return
        fill(db)
        print("Đã nạp 4 người dùng, 6 dịch vụ, 10 lịch đặt")


if __name__ == "__main__":
    main()
