"""Chương 3: sổ chính bằng SQLite. Mọi giá trị đi qua dấu ?, không ghép chuỗi SQL."""
import csv
import json
import sqlite3
from datetime import datetime, timedelta, timezone
from pathlib import Path

GIO_VN = timezone(timedelta(hours=7))
HAN_HUY = timedelta(minutes=10)

BANG = """
CREATE TABLE IF NOT EXISTS san_pham (
    ma TEXT PRIMARY KEY, ten TEXT NOT NULL,
    ton_dau INTEGER NOT NULL, nguong INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS giao_dich (
    id INTEGER PRIMARY KEY,
    update_id INTEGER NOT NULL UNIQUE,
    luc TEXT NOT NULL, nguoi_id INTEGER NOT NULL,
    loai TEXT NOT NULL CHECK (loai IN ('don', 'chi')),
    ma TEXT, so_luong INTEGER, noi_dung TEXT,
    so_tien INTEGER NOT NULL, thanh_toan TEXT,
    da_huy INTEGER NOT NULL DEFAULT 0,
    da_dong_bo INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS ghi_nho (khoa TEXT PRIMARY KEY, gia_tri TEXT NOT NULL);
"""


class So:
    def __init__(self, duong_dan):
        if str(duong_dan) != ":memory:":
            Path(duong_dan).parent.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(duong_dan)
        self.db.row_factory = sqlite3.Row
        self.db.executescript(BANG)

    def nap_san_pham(self, tep_csv):
        with open(tep_csv, encoding="utf-8-sig", newline="") as f, self.db:
            self.db.executemany(
                "INSERT INTO san_pham VALUES (:ma, :ten, :ton_dau, :nguong) "
                "ON CONFLICT (ma) DO UPDATE SET ten=excluded.ten, nguong=excluded.nguong",
                list(csv.DictReader(f)))

    def kho(self):
        return {r["ma"] for r in self.db.execute("SELECT ma FROM san_pham")}

    def ghi(self, update_id, luc, nguoi_id, loai, du_lieu):
        """True nếu ghi mới, False nếu update_id đã có trong sổ."""
        with self.db:
            con_tro = self.db.execute(
                "INSERT INTO giao_dich (update_id, luc, nguoi_id, loai, ma, so_luong,"
                " noi_dung, so_tien, thanh_toan) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
                " ON CONFLICT (update_id) DO NOTHING",
                (update_id, luc.isoformat(), nguoi_id, loai,
                 du_lieu.get("ma"), du_lieu.get("so_luong"), du_lieu.get("noi_dung"),
                 du_lieu.get("thanh_tien", du_lieu.get("so_tien")),
                 du_lieu.get("thanh_toan")))
        return con_tro.rowcount == 1

    def ton_kho(self, ma=None):
        sql = """SELECT p.ma, p.ten, p.nguong,
                        p.ton_dau - COALESCE(SUM(g.so_luong), 0) AS ton
                 FROM san_pham p LEFT JOIN giao_dich g
                      ON g.ma = p.ma AND g.loai = 'don' AND g.da_huy = 0
                 WHERE ? IS NULL OR p.ma = ?
                 GROUP BY p.ma ORDER BY p.ma"""
        return [dict(r) for r in self.db.execute(sql, (ma, ma))]

    def bao_cao(self, ngay):
        """ngay dạng '2026-12-21', theo giờ Việt Nam vì cột luc lưu giờ Việt Nam."""
        kq = {"so_don": 0, "thu": 0, "chi": 0, "theo_tt": {}}
        for r in self.db.execute(
                "SELECT loai, thanh_toan, COUNT(*) AS dem, SUM(so_tien) AS tong "
                "FROM giao_dich WHERE da_huy = 0 AND substr(luc, 1, 10) = ? "
                "GROUP BY loai, thanh_toan ORDER BY tong DESC", (ngay,)):
            if r["loai"] == "don":
                kq["so_don"] += r["dem"]
                kq["thu"] += r["tong"]
                kq["theo_tt"][r["thanh_toan"]] = r["tong"]
            else:
                kq["chi"] += r["tong"]
        return kq

    def huy_gan_nhat(self, nguoi_id, luc):
        """Đánh dấu huỷ giao dịch gần nhất của chính người này, trong 10 phút."""
        r = self.db.execute(
            "SELECT * FROM giao_dich WHERE nguoi_id = ? AND da_huy = 0 "
            "ORDER BY id DESC LIMIT 1", (nguoi_id,)).fetchone()
        if r is None or luc - datetime.fromisoformat(r["luc"]) > HAN_HUY:
            return None
        with self.db:  # đặt lại da_dong_bo để bảng tính cũng nhận dòng huỷ
            self.db.execute(
                "UPDATE giao_dich SET da_huy = 1, da_dong_bo = 0 WHERE id = ?", (r["id"],))
        return dict(r)

    def cho_dong_bo(self, gioi_han):
        return [dict(r) for r in self.db.execute(
            "SELECT * FROM giao_dich WHERE da_dong_bo = 0 ORDER BY id LIMIT ?", (gioi_han,))]

    def danh_dau_dong_bo(self, cac_id):
        with self.db:
            self.db.executemany("UPDATE giao_dich SET da_dong_bo = 1 WHERE id = ?",
                                [(i,) for i in cac_id])

    def nho(self, khoa, gia_tri):
        with self.db:
            self.db.execute(
                "INSERT INTO ghi_nho VALUES (?, ?) "
                "ON CONFLICT (khoa) DO UPDATE SET gia_tri = excluded.gia_tri",
                (khoa, json.dumps(gia_tri, ensure_ascii=False)))

    def nho_lai(self, khoa, mac_dinh=None):
        r = self.db.execute("SELECT gia_tri FROM ghi_nho WHERE khoa = ?", (khoa,)).fetchone()
        return json.loads(r["gia_tri"]) if r else mac_dinh

    def sao_luu(self, tep):
        """Chép sổ an toàn cả khi bot đang ghi."""
        dich = sqlite3.connect(tep)
        try:
            self.db.backup(dich)
        finally:
            dich.close()

    def dong(self):
        self.db.close()
