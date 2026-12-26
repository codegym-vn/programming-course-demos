import os

os.environ["SECRET_KEY"] = "khoa-chi-dung-khi-chay-test-0123456789"

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db, make_engine
from app.main import app
from app.security import create_token
from app.seed import fill


@pytest.fixture
def db():
    """Cơ sở dữ liệu trong bộ nhớ, tạo mới cho từng test."""
    engine = make_engine("sqlite://", poolclass=StaticPool)
    Base.metadata.create_all(engine)
    with Session(engine) as session:
        fill(session, iterations=1000)  # ít vòng băm để test chạy nhanh
        yield session
    engine.dispose()


@pytest.fixture
def client(db):
    def use_test_db():
        with Session(db.get_bind(), expire_on_commit=False) as session:
            yield session

    app.dependency_overrides[get_db] = use_test_db
    # Không dùng "with" để khỏi chạy lifespan, tức không đụng tới tệp .db thật
    yield TestClient(app)
    app.dependency_overrides.clear()


@pytest.fixture
def auth():
    """auth(2) trả về header đăng nhập của người dùng số 2."""
    return lambda user_id: {"Authorization": f"Bearer {create_token(user_id)}"}
