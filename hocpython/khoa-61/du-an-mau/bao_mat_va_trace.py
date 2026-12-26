"""Hàng rào dùng chung và nhật ký truy vết của SaoViet Ops."""

import json
import re
from datetime import datetime, timezone
from pathlib import Path

DUOI_CHO_PHEP = {".md", ".txt"}

MAU_NHAY_CAM = [
    # Khoá bí mật: giữ lại tên biến, che giá trị
    (re.compile(r"(?i)\b([A-Z0-9_]*(?:API_KEY|TOKEN|SECRET|PASSWORD)[A-Z0-9_]*)\s*[=:]\s*\S+"),
     r"\1=[ĐÃ CHE]"),
    (re.compile(r"\bsk-[A-Za-z0-9_-]{8,}"), "[ĐÃ CHE KHOÁ]"),
    (re.compile(r"\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b"), "[ĐÃ CHE EMAIL]"),
    (re.compile(r"(?<!\d)(?:\+84|0)(?:[ .-]?\d){9}(?!\d)"), "[ĐÃ CHE SĐT]"),
    # Đường dẫn hệ thống lộ tên người dùng và cấu trúc máy chủ
    (re.compile(r"(?:/(?:Users|home|root|var|etc|private)/|[A-Za-z]:\\)[^\s\"']+"),
     "[ĐÃ CHE ĐƯỜNG DẪN]"),
]


class BiChan(Exception):
    """Yêu cầu vi phạm chính sách an toàn. Thông điệp phải an toàn để cho người gọi xem."""


def duong_dan_an_toan(thu_muc_goc: Path, ten_tep: str) -> Path:
    """Trả về đường dẫn thật của tệp, hoặc báo BiChan nếu nó nằm ngoài thư mục gốc."""
    goc = thu_muc_goc.resolve()
    if "\x00" in ten_tep:
        raise BiChan("Tên tệp không hợp lệ.")
    # resolve() xử lý cả "..", đường dẫn tuyệt đối lẫn liên kết tượng trưng
    dich = (goc / ten_tep).resolve()
    if not dich.is_relative_to(goc):
        raise BiChan("Tài liệu nằm ngoài thư mục được phép.")
    if dich.suffix.lower() not in DUOI_CHO_PHEP:
        raise BiChan("Chỉ được đọc tệp .md và .txt.")
    return dich


def che_nhay_cam(van_ban: str) -> str:
    for mau, thay in MAU_NHAY_CAM:
        van_ban = mau.sub(thay, van_ban)
    return van_ban


def che_du_lieu(gia_tri):
    """Che đệ quy mọi chuỗi trong từ điển và danh sách."""
    if isinstance(gia_tri, str):
        return che_nhay_cam(gia_tri)
    if isinstance(gia_tri, dict):
        return {k: che_du_lieu(v) for k, v in gia_tri.items()}
    if isinstance(gia_tri, (list, tuple)):
        return [che_du_lieu(v) for v in gia_tri]
    return gia_tri


class Trace:
    """Ghi mỗi sự kiện thành một dòng JSON. Dữ liệu luôn được che trước khi ghi."""

    def __init__(self, tep: Path | None = None):
        self.tep = tep
        self.su_kien: list[dict] = []
        if tep:
            tep.parent.mkdir(parents=True, exist_ok=True)

    def ghi(self, ma_luot: str, buoc: int, su_kien: str, **chi_tiet) -> None:
        dong = {
            "thoi_diem": datetime.now(timezone.utc).isoformat(timespec="milliseconds"),
            "ma_luot": ma_luot, "buoc": buoc, "su_kien": su_kien,
            **che_du_lieu(chi_tiet),
        }
        self.su_kien.append(dong)
        if self.tep:
            with self.tep.open("a", encoding="utf-8") as f:
                f.write(json.dumps(dong, ensure_ascii=False) + "\n")

    def cac_tool(self, ma_luot: str) -> list[str]:
        """Tool mà bộ lập kế hoạch đã đề nghị trong một lượt, kể cả lần bị chặn."""
        return [d["tool"] for d in self.su_kien
                if d["ma_luot"] == ma_luot and d["su_kien"] == "de_nghi_tool"]
