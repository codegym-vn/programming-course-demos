"""Gây một lỗi có tên vào dữ liệu, để xem đường ống phản ứng thế nào.

uv run gay_loi.py                              xem danh sách lỗi
uv run gay_loi.py doi-cot 2026-11-12           gây lỗi trong tệp vận đơn
uv run gay_loi.py doi-cot 2026-11-12 nop_tien  gây lỗi trong tệp nộp tiền
uv run gay_loi.py sua                          trả mọi tệp về như cũ
"""
import csv
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

from sinh_du_lieu import COT, GOC, ghi_csv, sinh

DL = GOC / "du-lieu"
LOI = {
    "doi-cot": "đổi tên cột tiền thành thu_ho",
    "doi-thu-tu": "đổi chỗ cột thứ hai và thứ ba",
    "dong-hong": "dòng cuối ghi chữ vào cột tiền",
    "mat-tep": "tệp không được gửi tới",
    "lech-phieu": "mất 20 dòng cuối, phiếu gửi vẫn khai đủ",
    "doi-don-vi": "tiền ghi theo nghìn đồng, phiếu gửi cũng vậy",
    "gui-lap": "50 dòng đầu bị gửi hai lần, phiếu gửi khai theo",
    "buu-cuc-la": "10 dòng mang mã bưu cục HP9 chưa có trong danh sách",
    "toi-muon": "đơn đã giao của SG1 tới muộn 2 ngày",
    "toi-rat-muon": "đơn đã giao của SG1 tới muộn 5 ngày",
    "lech-gio": "bưu cục SG1 ghi giờ Việt Nam mà vẫn đề chữ Z",
    "sua-tep": "bên gửi sửa số tiền 5 dòng rồi gửi lại, phiếu gửi mới",
}


def doc(ten, ngay):
    tep = DL / f"{ten}_{ngay}.csv"
    if not tep.exists():
        sys.exit(f"Không có {tep.name}. Chạy uv run gay_loi.py sua để sinh lại.")
    with open(tep, encoding="utf-8", newline="") as f:
        dau, *dong = csv.reader(f)
    return tep, dau, dong


def viet(ten, ngay, dau, dong, sua_phieu=True):
    dong.sort(key=lambda d: (d[3], d[0]))
    ghi_csv(DL / f"{ten}_{ngay}.csv", [dau, *dong])
    if sua_phieu:
        phieu, d, cac = doc("phieu_gui", ngay)
        for x in cac:
            if x[0] == ten:
                x[1:] = [len(dong), sum(int(y[4]) for y in dong)]
        ghi_csv(phieu, [d, *cac])


def gay(loi, ngay, ten="van_don"):
    tep, dau, dong = doc(ten, ngay)
    if dau != COT[ten]:
        sys.exit(f"{tep.name} đang mang lỗi khác. Chạy uv run gay_loi.py sua trước.")
    if loi == "mat-tep":
        tep.unlink()
        return
    if loi == "doi-cot":
        return viet(ten, ngay, [*dau[:4], "thu_ho"], dong, False)
    if loi == "doi-thu-tu":
        dao = [[d[0], d[2], d[1], *d[3:]] for d in [dau, *dong]]
        return viet(ten, ngay, dao[0], dao[1:], False)
    if loi == "dong-hong":
        dong[-1][4] = "chua ro"
        return viet(ten, ngay, dau, dong, False)
    if loi == "lech-phieu":
        return viet(ten, ngay, dau, dong[:-20], False)
    if loi == "doi-don-vi":
        for d in dong:
            d[4] = int(d[4]) // 1000
    elif loi == "gui-lap":
        dong += [list(d) for d in dong[:50]]
    elif loi == "sua-tep":
        for d in dong[:5]:
            d[4] = int(d[4]) + 100000
    elif loi == "buu-cuc-la":
        for d in dong[:10]:
            d[dau.index("ma_buu_cuc")] = "HP9"
    elif loi == "lech-gio":
        for d in dong:
            if "SG1" in d:
                gio = datetime.strptime(d[3], "%Y-%m-%dT%H:%M:%SZ") + timedelta(hours=7)
                d[3] = gio.strftime("%Y-%m-%dT%H:%M:%SZ")
    elif loi in ("toi-muon", "toi-rat-muon"):
        if ten != "van_don":
            sys.exit("Lỗi này chỉ dùng cho tệp van_don.")
        sau = date.fromisoformat(ngay) + timedelta(days=2 if loi == "toi-muon" else 5)
        muon = [d for d in dong if d[1] == "SG1" and d[2] == "da_giao"]
        dong = [d for d in dong if d not in muon]
        _, dau2, dong2 = doc(ten, sau)
        viet(ten, sau, dau2, dong2 + muon)
    viet(ten, ngay, dau, dong)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    a = sys.argv[1:]
    if a == ["sua"]:
        sinh()
        print("Đã trả mọi tệp trong du-lieu/ về như cũ.")
    elif len(a) in (2, 3) and a[0] in LOI and (a[2:] or ["van_don"])[0] in COT:
        gay(*a)
        print(f"Đã gây lỗi {a[0]} ngày {a[1]}, tệp {(a[2:] or ['van_don'])[0]}: {LOI[a[0]]}.")
        print("Trả lại như cũ: uv run gay_loi.py sua")
    else:
        print(__doc__)
        for ten, y in LOI.items():
            print(f"  {ten:13} {y}")
        sys.exit(2 if a else 0)


if __name__ == "__main__":
    main()
