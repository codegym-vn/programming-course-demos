"""Tạo bộ dữ liệu giả lập của Tiệm Gia Dụng Mộc An (Khoá 57).

Chỉ dùng thư viện chuẩn. Chạy lại bao nhiêu lần cũng ra đúng các tệp cũ:
    python tao_du_lieu.py
Mọi tên người, mã Telegram và số liệu đều là hư cấu.
"""
import csv
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path

THU_MUC = Path(__file__).resolve().parent
GIO_VN = timezone(timedelta(hours=7))
BAT_DAU = datetime(2026, 12, 21, 8, 0, tzinfo=GIO_VN)

HANH = {"id": 100001, "is_bot": False, "first_name": "Hạnh"}   # chủ tiệm
TUAN = {"id": 100002, "is_bot": False, "first_name": "Tuấn"}   # kho
VY = {"id": 100003, "is_bot": False, "first_name": "Vy"}       # bán hàng
NGUOI_LA = {"id": 999009, "is_bot": False, "first_name": "Khách lạ"}

SAN_PHAM = [
    # ma, ten, gia_ban, ton_dau, nguong
    ("SP01", "Bình giữ nhiệt 500ml", 175000, 12, 5),
    ("SP02", "Hộp cơm inox 3 ngăn", 245000, 8, 3),
    ("SP03", "Nồi chiên không dầu 5L", 1290000, 4, 2),
    ("SP04", "Bộ dao nhà bếp 5 món", 320000, 10, 4),
    ("SP05", "Đèn bàn LED", 210000, 6, 3),
    ("SP06", "Khăn tắm cotton", 89000, 30, 10),
]


def don(ma, sl, tien, tt):
    return {"lenh": "don", "hop_le": True, "ma": ma, "so_luong": sl,
            "thanh_tien": tien, "thanh_toan": tt}


def chi(noi_dung, tien):
    return {"lenh": "chi", "hop_le": True, "noi_dung": noi_dung, "so_tien": tien}


def loi(lenh):
    return {"lenh": lenh, "hop_le": False}


BO_QUA = {"lenh": None, "hop_le": False}

# (update_id, phút kể từ 8:00, người gửi, nội dung, kết quả kỳ vọng ghi tay)
KICH_BAN = [
    (501, 5, VY, "/don SP01 2 350k CK", don("SP01", 2, 350000, "CK")),
    (502, 12, VY, "/don SP06 3 267.000 TM", don("SP06", 3, 267000, "TM")),
    (503, 20, TUAN, "/chi Grab 45k", chi("Grab", 45000)),
    (504, 26, TUAN, "/chi Mua băng keo đóng gói 120k", chi("Mua băng keo đóng gói", 120000)),
    (505, 41, VY, "don sp03 1 1tr29 ck", don("SP03", 1, 1290000, "CK")),
    (506, 45, HANH, "/ton SP01", {"lenh": "ton", "hop_le": True}),
    (507, 58, VY, "/don SP02 2 490k COD", don("SP02", 2, 490000, "COD")),
    (508, 63, VY, "/don SP09 1 99k CK", loi("don")),        # mã không có
    (509, 64, VY, "/don SP01 hai 350k CK", loi("don")),     # số lượng là chữ
    (510, 70, VY, "/don SP04 1 320 TM", loi("don")),        # quên chữ k
    (511, 82, NGUOI_LA, "/don SP01 10 1k CK", don("SP01", 10, 1000, "CK")),
    (501, 83, VY, "/don SP01 2 350k CK", don("SP01", 2, 350000, "CK")),  # gửi lặp
    (512, 95, TUAN, "/chi Tiền điện tháng 12 1.250.000đ", chi("Tiền điện tháng 12", 1250000)),
    (513, 97, TUAN, "/chi 45k", loi("chi")),                # thiếu nội dung
    (514, 110, VY, "/don@MocAnBot SP05 2 420k ck", don("SP05", 2, 420000, "CK")),
    (515, 121, VY, "chào cả nhà", {"lenh": "khong_ro", "hop_le": False}),
    (516, 122, VY, None, BO_QUA),                           # sticker
    (517, 130, HANH, "/baocao", {"lenh": "baocao", "hop_le": True}),
    (518, 150, VY, "/don SP01 6 1.05tr CK", don("SP01", 6, 1050000, "CK")),
    (519, 155, HANH, "/ton", {"lenh": "ton", "hop_le": True}),
    (520, 160, VY, "SUA:/don SP02 2 490k CK", BO_QUA),      # tin đã chỉnh sửa
    (521, 171, VY, "/don SP03", loi("don")),                # thiếu tham số
]


def tao_update(uid, phut, nguoi, chu, so_tin):
    tin = {
        "message_id": so_tin,
        "from": nguoi,
        "chat": {"id": nguoi["id"], "first_name": nguoi["first_name"], "type": "private"},
        "date": int((BAT_DAU + timedelta(minutes=phut)).timestamp()),
    }
    khoa = "message"
    if chu is None:
        tin["sticker"] = {"emoji": "👍", "file_id": "STICKER_MAU"}
    elif chu.startswith("SUA:"):
        khoa, tin["text"] = "edited_message", chu[4:]
    else:
        tin["text"] = chu
    return {"update_id": uid, khoa: tin}


def ghi_json(ten, du_lieu):
    chu = json.dumps(du_lieu, ensure_ascii=False, indent=2) + "\n"
    (THU_MUC / ten).write_text(chu, encoding="utf-8")


def main():
    with open(THU_MUC / "san_pham.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["ma", "ten", "gia_ban", "ton_dau", "nguong"])
        w.writerows(SAN_PHAM)

    updates = [tao_update(u, p, n, c, 1000 + i)
               for i, (u, p, n, c, _) in enumerate(KICH_BAN, start=1)]
    ghi_json("tin_nhan_mau.json", {"ok": True, "result": updates})
    ghi_json("ky_vong_phan_tich.json", [
        {"thu_tu": i, "update_id": u, **k}
        for i, (u, _, _, _, k) in enumerate(KICH_BAN, start=1)])

    # Hai ảnh chụp giá nhập của nhà cung cấp, dùng cho chặng cảnh báo biến động
    ghi_json("gia_nhap_truoc.json", {"luc": "2026-12-20T18:00:00+07:00", "gia": {
        "SP01": 120000, "SP02": 170000, "SP03": 980000,
        "SP04": 215000, "SP05": 140000, "SP06": 52000}})
    ghi_json("gia_nhap_sau.json", {"luc": "2026-12-21T08:00:00+07:00", "gia": {
        "SP01": 120000, "SP02": 185000, "SP03": 940000,
        "SP04": 215000, "SP06": 52000, "SP07": 75000}})

    (THU_MUC / "env.mau.txt").write_text(
        "# Đổi tên tệp này thành .env rồi điền giá trị thật. KHÔNG đưa .env lên GitHub.\n"
        "CHE_DO=offline\n"
        "TELEGRAM_BOT_TOKEN=\n"
        "DISCORD_WEBHOOK_URL=\n"
        "GOOGLE_SHEET_ID=\n"
        "ALLOWED_USER_IDS=100001,100002,100003\n"
        "ADMIN_CHAT_IDS=100001\n", encoding="utf-8")
    print(f"Đã tạo 6 tệp: {len(SAN_PHAM)} sản phẩm, {len(updates)} update mẫu")


if __name__ == "__main__":
    main()
