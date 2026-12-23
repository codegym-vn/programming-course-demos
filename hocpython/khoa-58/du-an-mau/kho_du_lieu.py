"""Lưu lịch sử vào SQLite. Mọi lệnh ghi đều chạy lại được mà không sinh trùng."""
import json
import sqlite3
from contextlib import closing

from chuan_hoa import chuan_hoa_gia, chuan_hoa_luong, chuan_hoa_url, tao_dinh_danh

SO_DO = """
CREATE TABLE IF NOT EXISTS muc (
    dinh_danh TEXT PRIMARY KEY,
    trang TEXT NOT NULL,
    ma TEXT,
    ten TEXT NOT NULL,
    url TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS lich_su (
    dinh_danh TEXT NOT NULL REFERENCES muc(dinh_danh),
    thoi_diem TEXT NOT NULL,
    gia_goc TEXT,
    gia INTEGER,
    gia_cao INTEGER,
    tinh_trang TEXT,
    PRIMARY KEY (dinh_danh, thoi_diem)
);
CREATE TABLE IF NOT EXISTS luot (
    trang TEXT NOT NULL,
    thoi_diem TEXT NOT NULL,
    so_ban_ghi INTEGER NOT NULL,
    trang_thai TEXT NOT NULL,
    PRIMARY KEY (trang, thoi_diem)
);
CREATE TABLE IF NOT EXISTS canh_bao (
    khoa TEXT NOT NULL,
    kenh TEXT NOT NULL,
    noi_dung TEXT NOT NULL,
    gui_luc TEXT,
    PRIMARY KEY (khoa, kenh)
);
"""


def mo_kho(duong_dan):
    ket_noi = sqlite3.connect(duong_dan)
    ket_noi.row_factory = sqlite3.Row
    ket_noi.executescript(SO_DO)
    return closing(ket_noi)


def lam_sach(ban_ghi, goc, loai):
    """Trả về (bản ghi sạch đã khử trùng, số trùng, số thiếu tên hoặc link)."""
    sach, trung, thieu = {}, 0, 0
    for bg in ban_ghi:
        if not bg.get("ten") or not bg.get("link"):
            thieu += 1
            continue
        url = chuan_hoa_url(bg["link"], goc)
        khoa = tao_dinh_danh(url)
        if khoa in sach:
            trung += 1
            continue
        if loai == "viec":
            gia, gia_cao = chuan_hoa_luong(bg.get("gia"))
        else:
            gia, gia_cao = chuan_hoa_gia(bg.get("gia")), None
        sach[khoa] = {"dinh_danh": khoa, "ma": bg.get("ma"), "ten": bg["ten"], "url": url,
                      "gia_goc": bg.get("gia"), "gia": gia, "gia_cao": gia_cao,
                      "tinh_trang": bg.get("tinh_trang")}
    return list(sach.values()), trung, thieu


def luot_truoc(kn, trang, thoi_diem):
    """Lượt TỐT gần nhất trước thời điểm này."""
    return kn.execute(
        "SELECT thoi_diem, so_ban_ghi FROM luot WHERE trang = ? AND thoi_diem < ? "
        "AND trang_thai = 'tot' ORDER BY thoi_diem DESC LIMIT 1", (trang, thoi_diem)).fetchone()


def luu_luot(kn, trang, thoi_diem, ban_ghi, trang_thai):
    """Một lượt là một giao dịch: hoặc lưu đủ, hoặc không lưu gì."""
    with kn:
        kn.execute("INSERT INTO luot VALUES (?, ?, ?, ?) ON CONFLICT (trang, thoi_diem) "
                   "DO UPDATE SET so_ban_ghi = excluded.so_ban_ghi, trang_thai = excluded.trang_thai",
                   (trang, thoi_diem, len(ban_ghi), trang_thai))
        if trang_thai != "tot":
            return 0
        them = 0
        for bg in ban_ghi:
            kn.execute("INSERT INTO muc VALUES (?, ?, ?, ?, ?) ON CONFLICT (dinh_danh) "
                       "DO UPDATE SET ten = excluded.ten",
                       (bg["dinh_danh"], trang, bg["ma"], bg["ten"], bg["url"]))
            them += kn.execute("INSERT OR IGNORE INTO lich_su VALUES (?, ?, ?, ?, ?, ?)",
                               (bg["dinh_danh"], thoi_diem, bg["gia_goc"], bg["gia"],
                                bg["gia_cao"], bg["tinh_trang"])).rowcount
        return them


def doc_luot(kn, trang, thoi_diem):
    hang = kn.execute("SELECT m.*, l.gia_goc, l.gia, l.gia_cao, l.tinh_trang FROM lich_su l "
                      "JOIN muc m USING (dinh_danh) WHERE m.trang = ? AND l.thoi_diem = ?",
                      (trang, thoi_diem))
    return {h["dinh_danh"]: dict(h) for h in hang}


def xep_hang_gui(kn, canh_bao, cac_kenh):
    """Đưa cảnh báo vào hàng chờ của từng kênh; khoá đã có thì bỏ qua."""
    with kn:
        return sum(kn.execute("INSERT OR IGNORE INTO canh_bao VALUES (?, ?, ?, NULL)",
                              (cb["khoa"], kenh, json.dumps(cb, ensure_ascii=False))).rowcount
                   for cb in canh_bao for kenh in cac_kenh)


def cho_gui(kn, kenh):
    return [json.loads(h["noi_dung"]) for h in kn.execute(
        "SELECT noi_dung FROM canh_bao WHERE kenh = ? AND gui_luc IS NULL ORDER BY rowid", (kenh,))]


def danh_dau_da_gui(kn, kenh, canh_bao, luc):
    with kn:
        kn.executemany("UPDATE canh_bao SET gui_luc = ? WHERE khoa = ? AND kenh = ?",
                       [(luc, cb["khoa"], kenh) for cb in canh_bao])
