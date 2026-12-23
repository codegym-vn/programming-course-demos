"""Sinh kho dữ liệu bán hàng giả lập của cửa hàng Sao Việt, 01/01/2026 đến 30/06/2026.

Chạy:  python tao_du_lieu_ecommerce.py
Ra:    ecommerce_saoviet.db và 4 tệp CSV cùng nội dung, đặt cạnh tệp này.

Mọi khách hàng, sản phẩm và đơn hàng đều do chương trình tạo ra, không có người thật.
Chạy lại luôn cho cùng một kết quả vì hạt giống ngẫu nhiên cố định.

Các tình huống cố ý cài vào dữ liệu:
1. Đơn thử nghiệm: đa số mang mã TEST_QA_..., nhưng vài đơn của tài khoản nội bộ có mã như đơn thường.
2. Đơn huỷ và đơn hoàn vẫn còn giá trị trong cột tong_tien.
3. Khoảng 5% đơn ghi ngày kiểu DD/MM/YYYY, còn lại là YYYY-MM-DD.
4. Đơn nhiều dòng hàng: JOIN rồi SUM cột của bảng đơn sẽ bị nhân dòng.
5. Từ tháng 5, TikTok Ads chạy mã HE30 giảm sâu: đơn tăng nhanh, hoàn nhiều, ít khách quay lại.
"""
import csv
import random
import sqlite3
from datetime import date, timedelta
from pathlib import Path

THU_MUC = Path(__file__).resolve().parent
rd = random.Random(2026).random          # chỉ dùng random() để mọi phiên bản Python cho cùng kết quả


def nguyen(a, b):
    """Số nguyên ngẫu nhiên từ a đến b, tính cả hai đầu."""
    return a + int(rd() * (b - a + 1))


def chon(ds, trong_so=None):
    if trong_so is None:
        return ds[int(rd() * len(ds))]
    x = rd() * sum(trong_so)
    for gia_tri, w in zip(ds, trong_so):
        x -= w
        if x < 0:
            return gia_tri
    return ds[-1]


# (tên, ngành hàng, giá bán, giá vốn)
SAN_PHAM = [
    ("Tai nghe không dây", "Phụ kiện điện tử", 390000, 300000),
    ("Sạc nhanh 30W", "Phụ kiện điện tử", 250000, 192000),
    ("Pin dự phòng 10000mAh", "Phụ kiện điện tử", 450000, 355000),
    ("Ốp lưng chống sốc", "Phụ kiện điện tử", 120000, 90000),
    ("Nồi chiên không dầu 5L", "Điện gia dụng", 1290000, 930000),
    ("Ấm siêu tốc 1,8L", "Điện gia dụng", 320000, 230000),
    ("Máy xay sinh tố", "Điện gia dụng", 690000, 490000),
    ("Quạt mini để bàn", "Điện gia dụng", 210000, 150000),
    ("Kem chống nắng", "Mỹ phẩm", 280000, 125000),
    ("Sữa rửa mặt", "Mỹ phẩm", 165000, 72000),
    ("Serum dưỡng ẩm", "Mỹ phẩm", 350000, 150000),
    ("Son dưỡng môi", "Mỹ phẩm", 95000, 40000),
    ("Áo thun cotton", "Thời trang", 180000, 95000),
    ("Váy hoa mùa hè", "Thời trang", 420000, 220000),
    ("Quần short thể thao", "Thời trang", 230000, 120000),
    ("Mũ rộng vành", "Thời trang", 150000, 75000),
    ("Bộ ga giường", "Nhà cửa", 560000, 335000),
    ("Đèn ngủ cảm ứng", "Nhà cửa", 240000, 140000),
    ("Kệ gỗ treo tường", "Nhà cửa", 310000, 185000),
    ("Hộp đựng thực phẩm", "Nhà cửa", 145000, 85000),
]
NGANH = ["Phụ kiện điện tử", "Điện gia dụng", "Mỹ phẩm", "Thời trang", "Nhà cửa"]

# khách mới mỗi tháng, xác suất mua lại, tỷ lệ huỷ, tỷ lệ hoàn, sở thích ngành hàng
KENH = {
    "TikTok Ads": ([14, 18, 26, 48, 78, 100], 0.09, 0.13, 0.25, [35, 10, 10, 40, 5]),
    "Shopee":     ([30, 30, 32, 32, 34, 34], 0.27, 0.08, 0.09, [25, 20, 25, 20, 10]),
    "Facebook":   ([25, 26, 24, 24, 22, 22], 0.22, 0.09, 0.08, [10, 20, 30, 25, 15]),
    "Organic":    ([25, 26, 27, 28, 28, 30], 0.46, 0.04, 0.03, [10, 25, 30, 10, 25]),
}
HO = ["Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Phan", "Vũ", "Đặng", "Bùi", "Đỗ"]
DEM = ["Minh", "Thu", "Gia", "Ngọc", "Quang", "Thanh", "Hải", "Khánh"]
TEN = ["An", "Bình", "Chi", "Dũng", "Giang", "Hà", "Khoa", "Lan", "Linh", "Nam",
       "Oanh", "Phúc", "Quân", "Thảo", "Trang", "Tuấn", "Vy", "Yến"]
KHU_VUC = {"Miền Bắc": 25000, "Miền Trung": 35000, "Miền Nam": 30000}
SO_NGAY = {1: 31, 2: 28, 3: 31, 4: 30, 5: 31, 6: 30}

san_pham = [(f"SP{i:02d}", *sp) for i, sp in enumerate(SAN_PHAM, 1)]


def tao_gio_hang(so_thich):
    """1 đến 4 mặt hàng khác nhau, trả về danh sách (mã SP, số lượng, đơn giá)."""
    gio = {}
    for _ in range(chon([1, 2, 3, 4], [40, 32, 18, 10])):
        nganh = chon(NGANH, so_thich)
        sp = chon([s for s in san_pham if s[2] == nganh])
        gio[sp[0]] = (sp[0], chon([1, 2, 3], [78, 17, 5]), sp[3])
    return list(gio.values())


def tao_voucher(kenh, thang, tong):
    """Trả về (mã voucher hoặc None, số tiền giảm), làm tròn tới nghìn đồng."""
    p_he = {"TikTok Ads": 0.80, "Shopee": 0.22, "Facebook": 0.10, "Organic": 0.03}[kenh]
    if thang >= 5 and rd() < p_he:
        return "HE30", int(tong * 0.30 / 1000) * 1000
    if rd() < 0.22:
        return "CHAO10", int(tong * 0.10 / 1000) * 1000
    return None, 0


khach, don_tho = [], []                  # don_tho: (ngày, mã KH, trạng thái, voucher, tiền giảm, ship, giỏ)
for thang in range(1, 7):
    for kenh, (moi, mua_lai, huy, hoan, so_thich) in KENH.items():
        for _ in range(moi[thang - 1]):
            khu_vuc = chon(list(KHU_VUC), [40, 20, 40])
            ngay_dau = date(2026, thang, nguyen(1, SO_NGAY[thang]))
            dang_ky = ngay_dau - timedelta(days=chon([0, 1, 3, 12], [60, 20, 12, 8]))
            khach.append([dang_ky, f"{chon(HO)} {chon(DEM)} {chon(TEN)}", kenh, khu_vuc, 0])
            kh = khach[-1]
            cac_ngay = [ngay_dau]
            for sau in range(thang, 7):
                p = mua_lai * (0.5 if sau == thang else 1.0) * 0.96 ** (sau - thang)
                if rd() < p:
                    tu = ngay_dau.day if sau == thang else 1
                    cac_ngay.append(date(2026, sau, nguyen(tu, SO_NGAY[sau])))
            for ngay in cac_ngay:
                gio = tao_gio_hang(so_thich)
                tong = sum(sl * gia for _, sl, gia in gio)
                voucher, giam = tao_voucher(kenh, ngay.month, tong)
                p_hoan = hoan * (1.35 if voucher == "HE30" else 0.85)
                trang_thai = chon(["completed", "cancelled", "returned"], [1 - huy - p_hoan, huy, p_hoan])
                ship = 0 if tong >= 800000 else KHU_VUC[khu_vuc]
                don_tho.append((ngay, kh, trang_thai, voucher, giam, ship, gio, False))

# tài khoản nội bộ của phòng kỹ thuật, dùng để thử hệ thống
for i in range(4):
    kh = [date(2026, 1, 2), f"Tài khoản thử {i + 1}", "Organic", "Miền Nam", 1]
    khach.append(kh)
    for lan in range(6):
        ngay = date(2026, lan + 1, nguyen(1, 28))
        sp = chon(san_pham)
        gio = [(sp[0], nguyen(5, 15), sp[3])]
        mang_ma_test = not (lan == 5 or (i == 0 and lan == 3))
        don_tho.append((ngay, kh, "completed", None, 0, 0, gio, mang_ma_test))

khach.sort(key=lambda k: k[0])
ma_kh = {id(k): f"KH{i:03d}" for i, k in enumerate(khach, 1)}
bang_khach = [(ma_kh[id(k)], k[1], k[2], k[3], k[0].isoformat(), k[4]) for k in khach]

don_tho.sort(key=lambda d: d[0])
bang_don, bang_dong = [], []
stt = stt_test = 0
for ngay, kh, trang_thai, voucher, giam, ship, gio, la_test in don_tho:
    if la_test:
        stt_test += 1
        ma_don = f"TEST_QA_{stt_test:02d}"
    else:
        stt += 1
        ma_don = f"DH{stt:04d}"
    chuoi_ngay = ngay.strftime("%d/%m/%Y") if rd() < 0.05 else ngay.isoformat()
    tong = sum(sl * gia for _, sl, gia in gio)
    bang_don.append((ma_don, ma_kh[id(kh)], chuoi_ngay, trang_thai, tong, voucher, giam, ship))
    for dong, (ma_sp, sl, gia) in enumerate(gio, 1):
        bang_dong.append((ma_don, dong, ma_sp, sl, gia))

BANG = {
    "khach_hang": (["ma_kh", "ten_kh", "kenh_thu_hut", "khu_vuc", "ngay_dang_ky", "is_internal_test"], bang_khach),
    "san_pham": (["ma_sp", "ten_sp", "nganh_hang", "gia_ban", "gia_von"], san_pham),
    "don_hang": (["ma_don", "ma_kh", "ngay_dat", "trang_thai", "tong_tien", "ma_voucher",
                  "voucher_amount", "shipping_fee"], bang_don),
    "chi_tiet_don_hang": (["ma_don", "dong", "ma_sp", "so_luong", "don_gia"], bang_dong),
}
LUOC_DO = """
CREATE TABLE khach_hang (
    ma_kh TEXT PRIMARY KEY, ten_kh TEXT NOT NULL, kenh_thu_hut TEXT NOT NULL,
    khu_vuc TEXT NOT NULL, ngay_dang_ky TEXT NOT NULL, is_internal_test INTEGER NOT NULL);
CREATE TABLE san_pham (
    ma_sp TEXT PRIMARY KEY, ten_sp TEXT NOT NULL, nganh_hang TEXT NOT NULL,
    gia_ban INTEGER NOT NULL, gia_von INTEGER NOT NULL);
CREATE TABLE don_hang (
    ma_don TEXT PRIMARY KEY, ma_kh TEXT NOT NULL REFERENCES khach_hang(ma_kh),
    ngay_dat TEXT NOT NULL, trang_thai TEXT NOT NULL, tong_tien INTEGER NOT NULL,
    ma_voucher TEXT, voucher_amount INTEGER NOT NULL, shipping_fee INTEGER NOT NULL);
CREATE TABLE chi_tiet_don_hang (
    ma_don TEXT NOT NULL REFERENCES don_hang(ma_don), dong INTEGER NOT NULL,
    ma_sp TEXT NOT NULL REFERENCES san_pham(ma_sp), so_luong INTEGER NOT NULL,
    don_gia INTEGER NOT NULL, PRIMARY KEY (ma_don, dong));
"""


def main():
    tep_db = THU_MUC / "ecommerce_saoviet.db"
    tep_db.unlink(missing_ok=True)
    ket_noi = sqlite3.connect(tep_db)
    ket_noi.executescript(LUOC_DO)
    for ten, (cot, dong) in BANG.items():
        ket_noi.executemany(f"INSERT INTO {ten} VALUES ({','.join('?' * len(cot))})", dong)
        with open(THU_MUC / f"{ten}.csv", "w", encoding="utf-8-sig", newline="") as tep:
            ghi = csv.writer(tep)
            ghi.writerow(cot)
            ghi.writerows(dong)
        print(f"{ten}: {len(dong)} dòng")
    ket_noi.commit()
    ket_noi.close()


if __name__ == "__main__":
    main()
