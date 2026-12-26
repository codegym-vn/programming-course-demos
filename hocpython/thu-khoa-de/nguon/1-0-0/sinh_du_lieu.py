"""Sinh dữ liệu của hãng giao hàng hư cấu Bến Xanh vào thư mục du-lieu/.

uv run sinh_du_lieu.py

Chạy lại luôn ra đúng dữ liệu cũ, kể cả khi bạn đã sửa hay làm hỏng tệp.
Mỗi đêm có ba tệp, NGAY là ngày nhận theo giờ Việt Nam:
  van_don_NGAY.csv    các lần đổi trạng thái của vận đơn
  nop_tien_NGAY.csv   tiền thu hộ mà bưu cục nộp về hãng
  phieu_gui_NGAY.csv  bên gửi khai số dòng và tổng tiền của hai tệp trên
Cột giờ ghi theo UTC, có chữ Z ở cuối. Giả định của bộ sinh: khoảng 1% dòng
vận đơn gửi lặp, 3% cập nhật tới muộn 1-3 ngày, đơn tạo rải đều 24 giờ.
"""
import csv
import random
import sys
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

GOC = Path(__file__).resolve().parent
VN = timezone(timedelta(hours=7))
DAU, SO_NGAY = date(2026, 11, 1), 14
BUU_CUC = [("HN1", "Cầu Giấy", "Hà Nội"), ("HN2", "Long Biên", "Hà Nội"),
           ("DN1", "Hải Châu", "Đà Nẵng"), ("SG1", "Thủ Đức", "TP. Hồ Chí Minh"),
           ("SG2", "Tân Bình", "TP. Hồ Chí Minh"), ("CT1", "Ninh Kiều", "Cần Thơ")]
COT = {"van_don": ["ma_van_don", "ma_buu_cuc", "trang_thai", "luc_xay_ra", "tien_thu_ho"],
       "nop_tien": ["ma_phieu", "ma_van_don", "ma_buu_cuc", "luc_nop", "so_tien"]}


def utc(luc):
    return luc.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def ghi_csv(tep, cac_dong):
    with open(tep, "w", newline="", encoding="utf-8") as f:
        csv.writer(f).writerows(cac_dong)


def sinh(thu_muc=GOC / "du-lieu", don_moi_ngay=300, hat=2026):
    r, r2 = random.Random(hat), random.Random(hat + 1)
    ngay = [DAU + timedelta(days=i) for i in range(SO_NGAY)]
    van_don, nop_tien = {n: [] for n in ngay}, {n: [] for n in ngay}
    so = phieu = 0
    for i in range(SO_NGAY):
        for _ in range(don_moi_ngay + r.randint(-30, 30)):
            so += 1
            ma, bc = f"BX{so:06d}", r.choice(BUU_CUC)[0]
            tien = r.randrange(50, 900) * 1000
            tao = datetime(DAU.year, DAU.month, DAU.day, tzinfo=VN) + timedelta(
                days=i, seconds=r.randrange(86400))
            lay = tao + timedelta(hours=r.uniform(2, 14))
            xong = lay + timedelta(hours=r.uniform(4, 40))
            cuoi = "da_giao" if r.random() < 0.92 else "hoan"
            for tt, luc in (("tao", tao), ("dang_giao", lay), (cuoi, xong)):
                tre = r.randint(1, 3) if tt != "tao" and r.random() < 0.03 else 0
                nhan = luc.astimezone(VN).date() + timedelta(days=tre)
                if nhan in van_don:
                    dong = [ma, bc, tt, utc(luc), tien]
                    van_don[nhan].append(dong)
                    if r.random() < 0.01:
                        van_don[nhan].append(dong)
            if cuoi == "da_giao":
                nop = xong + timedelta(hours=r2.uniform(1, 30))
                thieu = r2.randrange(1, 6) * 10000 if r2.random() < 0.01 else 0
                if nop.astimezone(VN).date() in nop_tien:
                    phieu += 1
                    nop_tien[nop.astimezone(VN).date()].append(
                        [f"NT{phieu:06d}", ma, bc, utc(nop), max(tien - thieu, 0)])
    thu_muc.mkdir(parents=True, exist_ok=True)
    ghi_csv(thu_muc / "buu_cuc.csv", [["ma_buu_cuc", "ten", "tinh"], *BUU_CUC])
    for n in ngay:
        khai = [["tep", "so_dong", "tong_tien"]]
        for ten, bang in (("van_don", van_don), ("nop_tien", nop_tien)):
            dong = sorted(bang[n], key=lambda d: (d[3], d[0]))
            ghi_csv(thu_muc / f"{ten}_{n}.csv", [COT[ten], *dong])
            khai.append([ten, len(dong), sum(d[4] for d in dong)])
        ghi_csv(thu_muc / f"phieu_gui_{n}.csv", khai)
    return so, phieu


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    so, phieu = sinh()
    print(f"Đã sinh {so} vận đơn, {phieu} phiếu nộp tiền,",
          f"{SO_NGAY} ngày từ {DAU}, vào du-lieu/")
