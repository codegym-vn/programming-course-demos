from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.config import get_settings
from app.database import Base, SessionLocal, make_engine
from app.routers import auth, bookings, services


@asynccontextmanager
async def lifespan(_app: FastAPI):
    engine = make_engine(get_settings().database_url)
    SessionLocal.configure(bind=engine)
    Base.metadata.create_all(engine)
    yield
    engine.dispose()


app = FastAPI(title="SaoViet Booking API", version="1.0.0", lifespan=lifespan)
app.include_router(auth.router)
app.include_router(services.router)
app.include_router(bookings.router)


@app.get("/health", tags=["health"])
def health():
    return {"status": "ok"}
