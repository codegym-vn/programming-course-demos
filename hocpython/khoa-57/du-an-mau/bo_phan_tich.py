"""Chương 1: biến tin nhắn thành dữ liệu sạch. Không mạng, không cơ sở dữ liệu."""
import re
import unicodedata

LENH = {"don", "chi", "ton", "baocao", "huy"}
BI_DANH = {"đơn": "don", "tồn": "ton", "huỷ": "huy", "hủy": "huy"}
THANH_TOAN = {"TM", "CK", "COD"}
MAU_DON = "Mẫu đúng: /don SP01 2 350k CK"
MAU_CHI = "Mẫu đúng: /chi Grab 45k"


def doi_tien(chuoi):
    """'350k', '1.2tr', '1tr25', '350.000đ' -> số nguyên đồng; không rõ nghĩa -> None."""
    s = chuoi.strip().lower().removesuffix("đ")
    m = re.fullmatch(r"(\d+)tr(\d{1,3})", s)
    if m:
        return int(m[1]) * 1_000_000 + int(m[2].ljust(6, "0"))
    m = re.fullmatch(r"(\d+(?:[.,]\d{1,2})?)(k|tr)", s)
    if m:
        he_so = 1000 if m[2] == "k" else 1_000_000
        return round(float(m[1].replace(",", ".")) * he_so)
    if re.fullmatch(r"\d+|\d{1,3}(\.\d{3})+", s):
        return int(s.replace(".", ""))
    return None


def tach_lenh(tin):
    phan = unicodedata.normalize("NFC", tin).split()
    if not phan:
        return "khong_ro", []
    ten = phan[0].lstrip("/").split("@")[0].lower()
    ten = BI_DANH.get(ten, ten)
    if ten not in LENH:
        return "khong_ro", []
    return ten, phan[1:]


def kiem_tra_tien(chu):
    """Trả về (số tiền, danh sách lỗi)."""
    tien = doi_tien(chu)
    if tien is None:
        return None, [f"Không hiểu số tiền: {chu}"]
    if tien < 1000:
        return None, [f"Số tiền {tien} quá nhỏ, bạn quên chữ k?"]
    return tien, []


def phan_tich_don(tham_so, kho):
    if len(tham_so) != 4:
        return {}, [MAU_DON]
    ma, so_luong, chu_tien, thanh_toan = tham_so
    ma, thanh_toan = ma.upper(), thanh_toan.upper()
    loi = []
    if ma not in kho:
        loi.append(f"Không có mã {ma}")
    if not so_luong.isdecimal() or int(so_luong) == 0:
        loi.append(f"Số lượng chưa đúng: {so_luong}")
    tien, loi_tien = kiem_tra_tien(chu_tien)
    loi += loi_tien
    if thanh_toan not in THANH_TOAN:
        loi.append("Thanh toán phải là TM, CK hoặc COD")
    if loi:
        return {}, loi
    return {"ma": ma, "so_luong": int(so_luong),
            "thanh_tien": tien, "thanh_toan": thanh_toan}, []


def phan_tich_chi(tham_so):
    if len(tham_so) < 2:
        return {}, [MAU_CHI]
    tien, loi = kiem_tra_tien(tham_so[-1])
    if loi:
        return {}, loi
    return {"noi_dung": " ".join(tham_so[:-1]), "so_tien": tien}, []


def phan_tich_tin(tin, kho):
    """Trả về (lệnh, dữ liệu, tham số, danh sách lỗi)."""
    lenh, tham_so = tach_lenh(tin)
    du_lieu, loi = {}, []
    if lenh == "don":
        du_lieu, loi = phan_tich_don(tham_so, kho)
    elif lenh == "chi":
        du_lieu, loi = phan_tich_chi(tham_so)
    elif lenh == "khong_ro":
        loi = ["Mình chưa hiểu. Thử: /don, /chi, /ton, /huy, /baocao"]
    return lenh, du_lieu, tham_so, loi


def phan_tich_update(update, kho):
    """Dạng gọn để đối chiếu với ky_vong_phan_tich.json."""
    tin = update.get("message", {}).get("text")
    if not tin:
        return {"lenh": None, "hop_le": False}
    lenh, du_lieu, _, loi = phan_tich_tin(tin, kho)
    return {"lenh": lenh, "hop_le": not loi, **du_lieu}
