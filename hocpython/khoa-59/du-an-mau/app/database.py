from collections.abc import Iterator

from sqlalchemy import Engine, create_engine, event
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker


class Base(DeclarativeBase):
    pass


SessionLocal = sessionmaker(expire_on_commit=False)


def make_engine(url: str, **options) -> Engine:
    if not url.startswith("sqlite"):
        return create_engine(url, pool_pre_ping=True, **options)
    engine = create_engine(url, connect_args={"check_same_thread": False}, **options)

    @event.listens_for(engine, "connect")
    def turn_on_foreign_keys(connection, _record):
        # SQLite mặc định không kiểm tra khoá ngoại
        connection.execute("PRAGMA foreign_keys=ON")

    return engine


def get_db() -> Iterator[Session]:
    """Mỗi request một session. Session chưa commit sẽ bị hoàn tác khi đóng."""
    with SessionLocal() as db:
        yield db
