"""Đọc cấu hình từ biến môi trường, thiếu hoặc yếu thì dừng ngay lúc khởi động."""
import os
from functools import lru_cache
from pathlib import Path

ENV_FILE = Path(".env")


def load_env_file(path: Path = ENV_FILE) -> None:
    """Nạp tệp .env. Biến đã có sẵn trong môi trường được ưu tiên."""
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            name, value = line.split("=", 1)
            os.environ.setdefault(name.strip(), value.strip())


class Settings:
    def __init__(self) -> None:
        self.secret_key = os.environ.get("SECRET_KEY", "")
        if len(self.secret_key) < 32:
            raise RuntimeError("SECRET_KEY bị thiếu hoặc ngắn hơn 32 ký tự")
        self.token_minutes = int(os.environ.get("TOKEN_MINUTES", "60"))
        url = os.environ.get("DATABASE_URL", "sqlite:///./saoviet.db")
        # Dịch vụ đám mây thường cấp địa chỉ postgres:// hoặc postgresql://
        for prefix in ("postgres://", "postgresql://"):
            if url.startswith(prefix):
                url = "postgresql+psycopg://" + url[len(prefix):]
        self.database_url = url


@lru_cache
def get_settings() -> Settings:
    load_env_file()
    return Settings()
