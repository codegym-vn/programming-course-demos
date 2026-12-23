"""Kiểm chứng dự án SaoViet Booking. Chạy: python kiem_chung.py
Không đụng tới .env hay tệp .db của bạn. Thoát với mã 1 nếu có mục không đạt."""
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

GOC = Path(__file__).resolve().parent
os.chdir(GOC)
os.environ["SECRET_KEY"] = "khoa-chi-dung-khi-kiem-chung-0123456789"
sys.dont_write_bytecode = True

from fastapi.testclient import TestClient
from sqlalchemy import func, select
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db, make_engine
from app.main import app
from app.models import Booking
from app.security import create_token
from app.seed import fill, read_json

ket_qua = []


def bao(ten, dat, ghi_chu=""):
    ket_qua.append(bool(dat))
    print("ĐẠT " if dat else "HỎNG", ten, ghi_chu)


def bo_qua(ten, ly_do):
    print("BỎ QUA", ten, f"({ly_do})")


def moi_truong(url="sqlite://", **tuy_chon):
    """Tạo cơ sở dữ liệu có dữ liệu mẫu và một TestClient dùng nó."""
    engine = make_engine(url, **tuy_chon)
    Base.metadata.create_all(engine)
    with Session(engine) as db:
        fill(db, iterations=1000)

    def db_thu():
        with Session(engine, expire_on_commit=False) as db:
            yield db

    app.dependency_overrides[get_db] = db_thu
    return engine, TestClient(app)


def dang_nhap(ma_nguoi):
    return {"Authorization": f"Bearer {create_token(ma_nguoi)}"} if ma_nguoi else {}


def kiem_yeu_cau_mau():
    for y in read_json("yeu_cau_mau"):
        engine, client = moi_truong(poolclass=StaticPool)
        r = client.request(y["method"], y["path"], json=y["body"], headers=dang_nhap(y["nguoi_goi"]))
        bao(f"{y['ma']} {y['mo_ta']}", r.status_code == y["ma_ky_vong"] and "hashed_password" not in r.text,
            f"{r.status_code}, cần {y['ma_ky_vong']}")
        engine.dispose()


def kiem_dat_cung_luc():
    """Tám người đặt cùng một khung giờ cùng lúc: chỉ một người được."""
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as thu_muc:
        engine, client = moi_truong(f"sqlite:///{Path(thu_muc) / 'thu.db'}")
        than = {"service_id": 1, "start_at": "2027-01-15T09:00", "end_at": "2027-01-15T10:00"}

        def dat(i):
            return client.post("/bookings", json=than, headers=dang_nhap(2 + i % 3)).status_code

        with ThreadPoolExecutor(8) as nhom:
            ma = sorted(nhom.map(dat, range(8)))
        with Session(engine) as db:
            so_lich = db.scalar(select(func.count(Booking.id)))
        engine.dispose()
        bao("Tám người đặt cùng lúc", ma == [201] + [409] * 7 and so_lich == 11, str(ma))


def kiem_openapi():
    tai_lieu = app.openapi()
    dau_ra = {t: s for t, s in tai_lieu["components"]["schemas"].items() if t.endswith("Out")}
    bao("Schema đầu ra không có trường mật khẩu",
        dau_ra and not any("password" in p for s in dau_ra.values() for p in s["properties"]))
    so = sum(len(v) for p, v in tai_lieu["paths"].items() if p != "/health")
    bao("Đủ 9 endpoint nghiệp vụ", so == 9, f"có {so}")


def kiem_cau_hinh():
    with tempfile.TemporaryDirectory() as trong:
        for ten, khoa in [("thiếu", None), ("quá ngắn", "dev123")]:
            env = {k: v for k, v in os.environ.items() if k != "SECRET_KEY"}
            if khoa:
                env["SECRET_KEY"] = khoa
            env["PYTHONPATH"] = str(GOC)
            r = subprocess.run([sys.executable, "-B", "-c", "from app.config import get_settings; get_settings()"],
                               cwd=trong, env=env, capture_output=True, text=True, encoding="utf-8", errors="replace")
            bao(f"Dừng khi SECRET_KEY {ten}", r.returncode != 0 and "RuntimeError" in r.stderr)


def kiem_dong_goi():
    lenh = [d.strip() for d in Path("Dockerfile").read_text(encoding="utf-8").splitlines()
            if d.strip() and not d.strip().startswith("#")]
    bao("Dockerfile có từ hai giai đoạn", sum(d.startswith("FROM ") for d in lenh) >= 2)
    cuoi = max(i for i, d in enumerate(lenh) if d.startswith("FROM "))
    nguoi = [d.split()[1] for d in lenh[cuoi:] if d.startswith("USER ")]
    bao("Giai đoạn cuối không chạy bằng root", nguoi and nguoi[-1].split(":")[0] not in ("root", "0"))
    bao("Image gốc có nhãn phiên bản", all(re.search(r":(?!latest)\S+", d) for d in lenh if d.startswith("FROM ")))
    bao("Không ghi khoá bí mật vào Dockerfile", not any("SECRET_KEY" in d for d in lenh))
    bo = {d.strip() for d in Path(".dockerignore").read_text(encoding="utf-8").splitlines()}
    bao(".dockerignore loại .env, .git, *.db", {".env", ".git", "*.db"} <= bo)
    mau = Path(".env.example").read_text(encoding="utf-8")
    bao(".env.example để trống khoá bí mật", re.search(r"^SECRET_KEY=\s*$", mau, re.M))


def kiem_docker_build():
    if shutil.which("docker") is None:
        return bo_qua("docker build", "máy không có Docker CLI")
    try:
        song = subprocess.run(["docker", "info"], capture_output=True, timeout=30).returncode == 0
    except subprocess.TimeoutExpired:
        song = False
    if not song:
        return bo_qua("docker build", "Docker chưa chạy")
    try:
        r = subprocess.run(["docker", "build", "-q", "-t", "saoviet-booking:kiem-chung", "."],
                           capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=900)
    except subprocess.TimeoutExpired:
        return bao("docker build", False, "quá 15 phút")
    bao("docker build", r.returncode == 0, r.stderr[-300:] if r.returncode else "")
    if r.returncode == 0:
        r = subprocess.run(["docker", "run", "--rm", "saoviet-booking:kiem-chung", "sh", "-c", "id -u; ls -A"],
                           capture_output=True, text=True, timeout=60)
        uid, *tep = r.stdout.split()
        bao("Container chạy bằng người dùng thường, chỉ có app", uid != "0" and tep == ["app"], f"uid {uid}, {tep}")


def kiem_pytest():
    r = subprocess.run([sys.executable, "-B", "-m", "pytest", "-q"], capture_output=True,
                       text=True, encoding="utf-8", errors="replace")
    dong_cuoi = (r.stdout.strip().splitlines() or [r.stderr[-200:]])[-1]
    bao("pytest", r.returncode == 0, dong_cuoi)


if __name__ == "__main__":
    kiem_yeu_cau_mau()
    kiem_dat_cung_luc()
    kiem_openapi()
    kiem_cau_hinh()
    kiem_dong_goi()
    kiem_docker_build()
    kiem_pytest()
    print(f"\n{sum(ket_qua)}/{len(ket_qua)} mục đạt")
    sys.exit(0 if all(ket_qua) else 1)
