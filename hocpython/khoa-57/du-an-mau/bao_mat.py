"""Chương 2: phân quyền và che dữ liệu nhạy cảm trong log."""
import logging
import re

LENH_NHAN_VIEN = {"don", "chi", "ton", "huy", "khong_ro"}
LENH_QUAN_TRI = {"baocao"}


def duoc_phep(nguoi_id, lenh, nguoi_dung, quan_tri):
    if nguoi_id in quan_tri:
        return lenh in LENH_NHAN_VIEN | LENH_QUAN_TRI
    if nguoi_id in nguoi_dung:
        return lenh in LENH_NHAN_VIEN
    return False


def che_nhay_cam(chu):
    chu = re.sub(r"\d{6,}:[\w-]{30,}", "[TOKEN]", chu)
    chu = re.sub(r"(discord(?:app)?\.com/api/webhooks/)\S+", r"\1[BÍ MẬT]", chu)
    return re.sub(r"(?<!\d)(0\d{2})\d{4}(\d{3})(?!\d)", r"\1****\2", chu)


class DinhDangChe(logging.Formatter):
    """Che cả nội dung lẫn traceback, vì che sau khi đã ghép thành một chuỗi."""

    def format(self, record):
        return che_nhay_cam(super().format(record))


def bat_log(muc=logging.INFO):
    tay_ghi = logging.StreamHandler()
    tay_ghi.setFormatter(DinhDangChe("%(asctime)s %(levelname)s %(message)s"))
    logging.basicConfig(level=muc, handlers=[tay_ghi], force=True)
    # httpx ghi cả URL ở mức INFO, mà URL của Telegram có chứa token
    logging.getLogger("httpx").setLevel(logging.WARNING)
