"""Tạo bộ dữ liệu mẫu của SaoViet Booking. Chạy: python tao_du_lieu.py
Mọi email dùng tên miền .example, mọi mật khẩu chỉ để thử trên máy cá nhân.
Thời gian là giờ Việt Nam, không kèm múi giờ."""
import json
from datetime import datetime
from pathlib import Path

THU_MUC = Path(__file__).resolve().parent

NGUOI_DUNG = [
    {"id": 1, "email": "lan@saoviet.example", "full_name": "Nguyễn Thị Lan", "role": "admin", "password_demo": "LanQuanTri2027"},
    {"id": 2, "email": "an@saoviet.example", "full_name": "Trần Văn An", "role": "member", "password_demo": "AnDatLich2027"},
    {"id": 3, "email": "binh@saoviet.example", "full_name": "Lê Thanh Bình", "role": "member", "password_demo": "BinhDatLich2027"},
    {"id": 4, "email": "chi@saoviet.example", "full_name": "Phạm Mai Chi", "role": "member", "password_demo": "ChiDatLich2027"},
]

DICH_VU = [
    {"id": 1, "name": "Phòng họp Hoa Sen", "kind": "room", "capacity": 8, "price_per_hour": 200000, "is_active": True},
    {"id": 2, "name": "Phòng họp Trống Đồng", "kind": "room", "capacity": 20, "price_per_hour": 450000, "is_active": True},
    {"id": 3, "name": "Tư vấn pháp lý", "kind": "consulting", "capacity": 2, "price_per_hour": 600000, "is_active": True},
    {"id": 4, "name": "Tư vấn kế toán thuế", "kind": "consulting", "capacity": 2, "price_per_hour": 500000, "is_active": True},
    {"id": 5, "name": "Phòng phỏng vấn Tre Xanh", "kind": "room", "capacity": 4, "price_per_hour": 150000, "is_active": True},
    {"id": 6, "name": "Phòng đào tạo Bến Thành", "kind": "room", "capacity": 40, "price_per_hour": 900000, "is_active": False},
]


def lich(id, service_id, owner_id, bat_dau, ket_thuc, status):
    return {"id": id, "service_id": service_id, "owner_id": owner_id,
            "start_at": bat_dau, "end_at": ket_thuc, "status": status}


# Lịch 2 và 3 chạm biên lúc 10:30; lịch 5 đã huỷ nên lịch 6 được đặt đè lên.
DAT_LICH = [
    lich(1, 1, 2, "2027-01-11T08:00", "2027-01-11T09:00", "confirmed"),
    lich(2, 1, 2, "2027-01-11T09:00", "2027-01-11T10:30", "confirmed"),
    lich(3, 1, 3, "2027-01-11T10:30", "2027-01-11T11:30", "pending"),
    lich(4, 2, 3, "2027-01-11T09:00", "2027-01-11T11:00", "confirmed"),
    lich(5, 3, 4, "2027-01-11T14:00", "2027-01-11T15:00", "cancelled"),
    lich(6, 3, 2, "2027-01-11T14:30", "2027-01-11T15:30", "pending"),
    lich(7, 4, 4, "2027-01-12T09:00", "2027-01-12T10:00", "confirmed"),
    lich(8, 5, 3, "2027-01-12T13:30", "2027-01-12T15:00", "pending"),
    lich(9, 1, 4, "2027-01-12T15:00", "2027-01-12T16:00", "cancelled"),
    lich(10, 2, 2, "2027-01-13T08:30", "2027-01-13T12:00", "pending"),
]


def yc(ma, mo_ta, nguoi, method, path, body, ky_vong):
    return {"ma": ma, "mo_ta": mo_ta, "nguoi_goi": nguoi, "method": method,
            "path": path, "body": body, "ma_ky_vong": ky_vong}


def dat(service_id, bat_dau, ket_thuc):
    return {"service_id": service_id, "start_at": bat_dau, "end_at": ket_thuc}


# Mỗi yêu cầu chạy độc lập trên dữ liệu mẫu ban đầu; nguoi_goi null là chưa đăng nhập.
YEU_CAU = [
    yc("R01", "Xem danh sách dịch vụ công khai", None, "GET", "/services", None, 200),
    yc("R02", "Xem dịch vụ không tồn tại", None, "GET", "/services/99", None, 404),
    yc("R03", "Mã dịch vụ không phải số", None, "GET", "/services/abc", None, 422),
    yc("R04", "Đặt lịch khi chưa đăng nhập", None, "POST", "/bookings", dat(1, "2027-01-11T13:00", "2027-01-11T14:00"), 401),
    yc("R05", "Đặt khung giờ còn trống", 2, "POST", "/bookings", dat(1, "2027-01-11T13:00", "2027-01-11T14:00"), 201),
    yc("R06", "Đặt trùng khung giờ", 4, "POST", "/bookings", dat(1, "2027-01-11T10:00", "2027-01-11T11:00"), 409),
    yc("R07", "Đặt chạm biên ngay sau lịch 3", 4, "POST", "/bookings", dat(1, "2027-01-11T11:30", "2027-01-11T12:30"), 201),
    yc("R08", "Đặt đè lên lịch đã huỷ", 2, "POST", "/bookings", dat(1, "2027-01-12T15:00", "2027-01-12T16:00"), 201),
    yc("R09", "Giờ kết thúc trước giờ bắt đầu", 2, "POST", "/bookings", dat(1, "2027-01-11T15:00", "2027-01-11T14:00"), 422),
    yc("R10", "An xem lịch của Bình", 2, "GET", "/bookings/3", None, 403),
    yc("R11", "Quản trị viên xem lịch của Bình", 1, "GET", "/bookings/3", None, 200),
    yc("R12", "An huỷ lịch của Bình", 2, "PATCH", "/bookings/3", {"status": "cancelled"}, 403),
    yc("R13", "An huỷ lịch của chính mình", 2, "PATCH", "/bookings/2", {"status": "cancelled"}, 200),
    yc("R14", "Thành viên tự xác nhận lịch", 2, "PATCH", "/bookings/6", {"status": "confirmed"}, 403),
    yc("R15", "Thành viên tạo dịch vụ", 2, "POST", "/services", {"name": "Phòng họp Mới", "kind": "room", "capacity": 6, "price_per_hour": 180000}, 403),
    yc("R16", "Quản trị viên tạo dịch vụ", 1, "POST", "/services", {"name": "Phòng họp Mới", "kind": "room", "capacity": 6, "price_per_hour": 180000}, 201),
]


def giao_nhau(a, b):
    return a["start_at"] < b["end_at"] and a["end_at"] > b["start_at"]


def tu_kiem():
    song = [d for d in DAT_LICH if d["status"] != "cancelled"]
    for d in DAT_LICH:
        assert datetime.fromisoformat(d["end_at"]) > datetime.fromisoformat(d["start_at"]), d
    for i, a in enumerate(song):
        for b in song[i + 1:]:
            assert not (a["service_id"] == b["service_id"] and giao_nhau(a, b)), (a, b)
    for y in YEU_CAU:
        if y["path"] == "/bookings" and y["ma_ky_vong"] in (201, 409):
            trung = any(d["service_id"] == y["body"]["service_id"] and giao_nhau(d, y["body"]) for d in song)
            assert trung == (y["ma_ky_vong"] == 409), y["ma"]


if __name__ == "__main__":
    tu_kiem()
    for ten, du_lieu in [("nguoi_dung", NGUOI_DUNG), ("dich_vu", DICH_VU),
                         ("dat_lich", DAT_LICH), ("yeu_cau_mau", YEU_CAU)]:
        dich = THU_MUC / f"{ten}.json"
        dich.write_text(json.dumps(du_lieu, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"{dich.name}: {len(du_lieu)} bản ghi")
