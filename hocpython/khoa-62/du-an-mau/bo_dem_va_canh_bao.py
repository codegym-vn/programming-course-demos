"""Phần tính toán và luật an toàn. Chỉ dùng thư viện chuẩn của Python.

Khung luôn ghi theo [x1, y1, x2, y2], gốc toạ độ ở góc trên bên trái, y hướng xuống.
"""
import json
import math
from datetime import datetime, timedelta


# ---------- Hình học ----------

def kep_khung(khung, rong, cao):
    """Kẹp khung vào trong ảnh; trả None nếu khung không còn diện tích."""
    x1, y1, x2, y2 = khung
    x1, x2 = max(0, min(x1, rong)), max(0, min(x2, rong))
    y1, y2 = max(0, min(y1, cao)), max(0, min(y2, cao))
    if x2 <= x1 or y2 <= y1:
        return None
    return [x1, y1, x2, y2]


def yolo_sang_xyxy(cx, cy, w, h, rong, cao):
    """Đổi khung YOLO chuẩn hoá (0 đến 1) sang pixel."""
    return [round((cx - w / 2) * rong), round((cy - h / 2) * cao),
            round((cx + w / 2) * rong), round((cy + h / 2) * cao)]


def iou(a, b):
    rong = max(0, min(a[2], b[2]) - max(a[0], b[0]))
    cao = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    giao = rong * cao
    hop = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - giao
    return giao / hop if hop > 0 else 0.0


def nms(ds, nguong=0.5):
    """Giữ detection có độ tin cậy cao nhất trong mỗi nhóm chồng lấp cùng lớp."""
    giu = []
    for d in sorted(ds, key=lambda d: -d["conf"]):
        if all(d["ten"] != g["ten"] or iou(d["xyxy"], g["xyxy"]) <= nguong for g in giu):
            giu.append(d)
    return giu


def tam_khung(khung):
    x1, y1, x2, y2 = khung
    return (x1 + x2) / 2, (y1 + y2) / 2


def chan_khung(khung):
    x1, _, x2, y2 = khung
    return (x1 + x2) / 2, y2


def trong_da_giac(diem, da_giac):
    """Bắn tia ngang sang phải và đếm số cạnh bị cắt: lẻ là ở trong."""
    x, y = diem
    trong = False
    for (xa, ya), (xb, yb) in zip(da_giac, da_giac[1:] + da_giac[:1]):
        if (ya > y) != (yb > y) and x < xa + (y - ya) * (xb - xa) / (yb - ya):
            trong = not trong
    return trong


# ---------- Đếm và luật ----------

class BoDemVach:
    """Đếm xe qua vạch ngang, mỗi track_id đúng một lần."""

    def __init__(self, vach_y):
        self.vach_y = vach_y
        self.y_truoc = {}
        self.xuong, self.len = [], []

    def cap_nhat(self, track_id, y):
        truoc = self.y_truoc.get(track_id)
        self.y_truoc[track_id] = y
        if truoc is None or track_id in self.xuong or track_id in self.len:
            return None
        if truoc < self.vach_y <= y:
            self.xuong.append(track_id)
            return "xuong"
        if truoc >= self.vach_y > y:
            self.len.append(track_id)
            return "len"
        return None


def co_mu(nguoi, ds_mu, ti_le_dau=0.35):
    """Có mũ nào mà tâm nằm trong phần đầu của khung người không?"""
    x1, y1, x2, y2 = nguoi
    day_dau = y1 + (y2 - y1) * ti_le_dau
    for mu in ds_mu:
        x, y = tam_khung(mu)
        if x1 <= x <= x2 and y1 <= y <= day_dau:
            return True
    return False


def goc_lung(vai, hong):
    """Góc nghiêng của lưng so với phương thẳng đứng, tính bằng độ."""
    return math.degrees(math.atan2(abs(vai[0] - hong[0]), hong[1] - vai[1]))


def goc_tai(a, b, c):
    """Góc tại đỉnh b của ba điểm a, b, c (0 đến 180 độ)."""
    g = math.degrees(math.atan2(a[1] - b[1], a[0] - b[0])
                     - math.atan2(c[1] - b[1], c[0] - b[0])) % 360
    return 360 - g if g > 180 else g


class BoDemSquat:
    """Hai ngưỡng: xuống dưới nguong_xuong rồi lên lại trên nguong_len mới tính một lần."""

    def __init__(self, nguong_xuong=110, nguong_len=160):
        self.nguong_xuong, self.nguong_len = nguong_xuong, nguong_len
        self.dang_xuong, self.so_lan = False, 0

    def cap_nhat(self, goc):
        if goc < self.nguong_xuong:
            self.dang_xuong = True
        elif goc > self.nguong_len and self.dang_xuong:
            self.dang_xuong = False
            self.so_lan += 1
        return self.so_lan


# ---------- Cảnh báo ----------

class BoLocCanhBao:
    """Debounce (đủ N frame liên tiếp) rồi cooldown (nghỉ giữa hai lần báo), riêng từng khoá."""

    def __init__(self, so_frame=5, cooldown_giay=10.0):
        self.so_frame, self.cooldown_giay = so_frame, cooldown_giay
        self.chuoi, self.lan_cuoi = {}, {}

    def cap_nhat(self, khoa, vi_pham, giay):
        if not vi_pham:
            self.chuoi[khoa] = 0
            return False
        self.chuoi[khoa] = self.chuoi.get(khoa, 0) + 1
        if self.chuoi[khoa] < self.so_frame:
            return False
        if khoa in self.lan_cuoi and giay - self.lan_cuoi[khoa] < self.cooldown_giay:
            return False
        self.lan_cuoi[khoa] = giay
        return True


NOI_DUNG = {
    "thieu_mu": "Người đi xe chưa đội mũ bảo hiểm",
    "vao_vung": "Có người trong vùng hạn chế",
    "cui_lung": "Ngồi cúi lưng quá lâu",
}


def tao_ban_ghi(luat, track_id, frame, fps, bat_dau, khung=None):
    """Bản ghi vi phạm: chỉ có dữ liệu cần để kiểm tra lại, không có tên hay khuôn mặt."""
    luc = bat_dau + timedelta(seconds=frame / fps)
    return {"luat": luat, "track_id": track_id, "frame": frame,
            "thoi_diem": luc.isoformat(timespec="seconds"), "khung": khung,
            "anh": f"{luc:%Y%m%d_%H%M%S}_{luat}_{track_id}.jpg"}


def tao_loi_nhan(ban_ghi):
    luc = datetime.fromisoformat(ban_ghi["thoi_diem"])
    return (f"CẢNH BÁO: {NOI_DUNG[ban_ghi['luat']]}\n"
            f"Đối tượng số {ban_ghi['track_id']}, lúc {luc:%H:%M:%S %d/%m/%Y}")


def precision_recall(phat_hien, dap_an):
    """So hai tập; trả (precision, recall), None khi mẫu số bằng 0."""
    phat_hien, dap_an = set(phat_hien), set(dap_an)
    dung = len(phat_hien & dap_an)
    return (dung / len(phat_hien) if phat_hien else None,
            dung / len(dap_an) if dap_an else None)


def ghi_dong_json(duong_dan, du_lieu):
    with open(duong_dan, "a", encoding="utf-8") as f:
        f.write(json.dumps(du_lieu, ensure_ascii=False) + "\n")
