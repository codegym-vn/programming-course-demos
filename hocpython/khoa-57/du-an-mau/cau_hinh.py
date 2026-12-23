"""Đọc cấu hình từ .env hoặc biến môi trường. Không in giá trị bí mật."""
import os
from dataclasses import dataclass, field
from pathlib import Path

THU_MUC = Path(__file__).resolve().parent


def doc_env(noi_dung):
    kq = {}
    for dong in noi_dung.splitlines():
        dong = dong.strip()
        if not dong or dong.startswith("#") or "=" not in dong:
            continue
        ten, gia_tri = dong.split("=", 1)
        kq[ten.strip()] = gia_tri.strip().strip("\"'")
    return kq


def doc_ids(chuoi):
    return {int(x) for x in chuoi.split(",") if x.strip()}


def kiem_tra(bien):
    """Danh sách vấn đề của cấu hình; rỗng là chạy được."""
    if bien.get("CHE_DO", "offline") != "live":
        return []
    loi = [f"Thiếu {ten}" for ten in
           ("TELEGRAM_BOT_TOKEN", "ALLOWED_USER_IDS", "ADMIN_CHAT_IDS")
           if not bien.get(ten)]
    if bien.get("GOOGLE_SHEET_ID") and not bien.get("GOOGLE_CREDENTIALS"):
        loi.append("Thiếu GOOGLE_CREDENTIALS (đường dẫn tệp JSON)")
    return loi


@dataclass
class CauHinh:
    che_do: str = "offline"
    # repr=False: lỡ print(cau_hinh) cũng không lộ bí mật
    token: str = field(default="", repr=False)
    discord_url: str = field(default="", repr=False)
    sheet_id: str = field(default="", repr=False)
    credentials: str = field(default="", repr=False)
    nguoi_dung: set = field(default_factory=set)
    quan_tri: set = field(default_factory=set)
    thu_muc_so: Path = THU_MUC / "so"


def thu_muc_du_lieu():
    for d in (THU_MUC / "du-lieu", THU_MUC.parent / "du-lieu"):
        if d.is_dir():
            return d
    raise SystemExit("Không thấy thư mục du-lieu")


def nap_cau_hinh(tep=THU_MUC / ".env"):
    bien = doc_env(tep.read_text(encoding="utf-8")) if tep.exists() else {}
    ten = ("CHE_DO", "TELEGRAM_BOT_TOKEN", "DISCORD_WEBHOOK_URL", "GOOGLE_SHEET_ID",
           "GOOGLE_CREDENTIALS", "ALLOWED_USER_IDS", "ADMIN_CHAT_IDS", "THU_MUC_SO")
    # Biến môi trường của máy chủ được ưu tiên hơn tệp .env
    bien.update({t: os.environ[t] for t in ten if os.environ.get(t)})
    loi = kiem_tra(bien)
    if loi:
        raise SystemExit("Cấu hình chưa đủ:\n- " + "\n- ".join(loi))
    return CauHinh(
        che_do=bien.get("CHE_DO", "offline"),
        token=bien.get("TELEGRAM_BOT_TOKEN", ""),
        discord_url=bien.get("DISCORD_WEBHOOK_URL", ""),
        sheet_id=bien.get("GOOGLE_SHEET_ID", ""),
        credentials=bien.get("GOOGLE_CREDENTIALS", ""),
        nguoi_dung=doc_ids(bien.get("ALLOWED_USER_IDS") or "100001,100002,100003"),
        quan_tri=doc_ids(bien.get("ADMIN_CHAT_IDS") or "100001"),
        thu_muc_so=Path(bien.get("THU_MUC_SO") or THU_MUC / "so"),
    )
