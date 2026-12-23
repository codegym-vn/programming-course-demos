"""Chương 3: đẩy hàng chờ từ SQLite sang bảng tính theo từng lô."""
import csv
import logging

COT = ["id", "luc", "nguoi_id", "loai", "ma", "so_luong", "noi_dung",
       "so_tien", "thanh_toan", "trang_thai"]


def thanh_dong(g):
    dong = ["" if g[c] is None else g[c] for c in COT[:-1]]
    return dong + ["HUỶ" if g["da_huy"] else "GHI"]


class BangTinhCSV:
    """Thay Google Sheets ở chế độ Offline."""

    def __init__(self, tep):
        self.tep = tep

    def them_dong(self, cac_dong):
        moi = not self.tep.exists()
        with open(self.tep, "a", encoding="utf-8-sig" if moi else "utf-8", newline="") as f:
            w = csv.writer(f)
            if moi:
                w.writerow(COT)
            w.writerows(cac_dong)


class BangTinhGoogle:
    def __init__(self, trang):
        self.trang = trang

    @classmethod
    def mo(cls, credentials, sheet_id):
        import gspread
        return cls(gspread.service_account(filename=credentials).open_by_key(sheet_id).sheet1)

    def them_dong(self, cac_dong):
        # RAW: nội dung bắt đầu bằng dấu = vẫn là chữ, không thành công thức
        self.trang.append_rows(cac_dong, value_input_option="RAW")


def dong_bo(so, bang_tinh, co_lo=5):
    """Trả về số dòng đã đẩy. Lô lỗi thì dừng, giữ nguyên trong hàng chờ."""
    da_day = 0
    while lo := so.cho_dong_bo(co_lo):
        try:
            bang_tinh.them_dong([thanh_dong(g) for g in lo])
        except Exception as loi:  # mạng, hạn mức, quyền: lần sau thử lại
            logging.warning("Đồng bộ dừng, còn chờ: %s", type(loi).__name__)
            break
        so.danh_dau_dong_bo([g["id"] for g in lo])  # chỉ sau khi gửi xong
        da_day += len(lo)
    return da_day
