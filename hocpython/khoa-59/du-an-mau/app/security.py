"""Băm mật khẩu bằng PBKDF2 (thư viện chuẩn) và ký JWT bằng PyJWT."""
import base64
import hashlib
import hmac
import secrets
from datetime import datetime, timedelta, timezone

import jwt

from app.config import get_settings

ITERATIONS = 600_000
ALGORITHM = "HS256"


def hash_password(password: str, iterations: int = ITERATIONS) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, iterations)
    parts = [base64.b64encode(x).decode() for x in (salt, digest)]
    return f"pbkdf2_sha256${iterations}${parts[0]}${parts[1]}"


def verify_password(password: str, stored: str) -> bool:
    _, iterations, salt, expected = stored.split("$")
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(),
                                 base64.b64decode(salt), int(iterations))
    return hmac.compare_digest(digest, base64.b64decode(expected))


def create_token(user_id: int, minutes: int | None = None) -> str:
    settings = get_settings()
    if minutes is None:
        minutes = settings.token_minutes
    payload = {
        "sub": str(user_id),
        "exp": datetime.now(timezone.utc) + timedelta(minutes=minutes),
    }
    return jwt.encode(payload, settings.secret_key, algorithm=ALGORITHM)


def read_token(token: str) -> int | None:
    """Trả về mã người dùng, hoặc None nếu token không dùng được."""
    try:
        payload = jwt.decode(token, get_settings().secret_key,
                             algorithms=[ALGORITHM],
                             options={"require": ["exp", "sub"]})
        return int(payload["sub"])
    except (jwt.InvalidTokenError, ValueError):
        return None
