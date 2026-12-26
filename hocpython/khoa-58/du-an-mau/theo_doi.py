"""Chạy trọn một lượt: thu thập → chuẩn hoá → lưu → so sánh → cảnh báo.

    python theo_doi.py                       # website giả lập ở cổng 8000
    python theo_doi.py --goc https://... --trang trang-cua-toi.json
Mã thoát: 0 tốt, 1 có trang hỏng hoặc kênh gửi hỏng, 2 có lượt đáng ngờ.
"""
import argparse
import json
import logging
import sys
from datetime import datetime
from pathlib import Path

import canh_bao
import kho_du_lieu as kho
from phat_hien import chon_canh_bao, danh_gia_luot, so_sanh
from thu_thap import thu_thap

O_DAY = Path(__file__).resolve().parent
log = logging.getLogger("theo_doi")
NHAN = {"moi": "Mới", "bien_mat": "Biến mất", "giam_gia": "Giảm giá", "tang_gia": "Tăng giá",
        "co_gia": "Bắt đầu có giá", "mat_gia": "Không còn giá", "hang_ve": "Có hàng trở lại",
        "doi_tinh_trang": "Đổi tình trạng"}


def viet_bao_cao(tep, thoi_diem, tom_tat):
    dong = [f"# Báo cáo lượt {thoi_diem}", ""]
    for t in tom_tat:
        dong += [f"## {t['trang']}: {t['trang_thai']}", "",
                 f"{t['so_ban_ghi']} mục, {t['trung']} trùng đã bỏ, {t['thieu']} thiếu dữ liệu.", ""]
        for td in t["thay_doi"]:
            them = ""
            if td.get("phan_tram") is not None:
                them = f" ({td['cu']} → {td['gia']}, giảm {td['phan_tram']}%)"
            dong.append(f"- {NHAN[td['kieu']]}: {td['ma']} {td['ten']}{them}")
        if t["trang_thai"] != "tot":
            dong.append("- Chưa so sánh vì dữ liệu lượt này không đáng tin")
        elif not t["co_luot_truoc"]:
            dong.append("- Lượt đầu tiên, chưa có gì để so sánh")
        elif not t["thay_doi"]:
            dong.append("- Không có thay đổi")
        dong.append("")
    tep.parent.mkdir(parents=True, exist_ok=True)
    tep.write_text("\n".join(dong), encoding="utf-8")


def chay_mot_luot(goc, thoi_diem, tep_db, cac_trang, nguong=10, thu_muc="ket_qua", hien=False):
    du_lieu = thu_thap(goc, cac_trang, hien=hien)
    tom_tat = []
    with kho.mo_kho(tep_db) as kn:
        for ch in cac_trang:
            ten, loai, kq = ch["ten"], ch["loai"], du_lieu[ch["ten"]]
            sach, trung, thieu = kho.lam_sach(kq["ban_ghi"], goc, loai)
            truoc = kho.luot_truoc(kn, ten, thoi_diem)
            trang_thai = danh_gia_luot(len(sach), truoc["so_ban_ghi"] if truoc else None, kq["loi"])
            them = kho.luu_luot(kn, ten, thoi_diem, sach, trang_thai)
            thay_doi, bao = [], []
            if trang_thai == "tot" and truoc:
                thay_doi = so_sanh(kho.doc_luot(kn, ten, truoc["thoi_diem"]),
                                   kho.doc_luot(kn, ten, thoi_diem), loai)
                bao = chon_canh_bao(thay_doi, nguong, thoi_diem[:10])
            xep = kho.xep_hang_gui(kn, bao, canh_bao.kenh_dang_bat())
            tom_tat.append({"trang": ten, "trang_thai": trang_thai, "tho": len(kq["ban_ghi"]),
                            "so_ban_ghi": len(sach), "trung": trung, "thieu": thieu, "them": them,
                            "thay_doi": thay_doi, "canh_bao": bao, "xep_moi": xep,
                            "co_luot_truoc": truoc is not None})
        da_gui = canh_bao.gui_het(kn, thoi_diem, thu_muc)
    viet_bao_cao(Path(thu_muc) / "bao_cao.md", thoi_diem, tom_tat)
    return tom_tat, da_gui


def in_tom_tat(tom_tat, da_gui):
    for t in tom_tat:
        print(f"{t['trang']}: {t['trang_thai']} | thô {t['tho']} | sạch {t['so_ban_ghi']} | "
              f"trùng {t['trung']} | lưu thêm {t['them']} | thay đổi {len(t['thay_doi'])} | "
              f"đáng báo {len(t['canh_bao'])}")
    print("Đã gửi:", ", ".join(f"{k} {'HỎNG' if v is None else v}" for k, v in da_gui.items()))


def main():
    ap = argparse.ArgumentParser(description="Theo dõi giá và tin tuyển dụng")
    ap.add_argument("--goc", default="http://127.0.0.1:8000")
    ap.add_argument("--trang", default=str(O_DAY / "trang.json"))
    ap.add_argument("--db", default=str(O_DAY / "lich_su_theo_doi.db"))
    ap.add_argument("--nguong", type=float, default=10)
    ap.add_argument("--thoi-diem", default=datetime.now().strftime("%Y-%m-%dT%H:%M"))
    ap.add_argument("--hien", action="store_true", help="hiện cửa sổ trình duyệt")
    a = ap.parse_args()
    from dotenv import load_dotenv
    load_dotenv(O_DAY / ".env")
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s",
                        handlers=[logging.StreamHandler(),
                                  logging.FileHandler(O_DAY / "nhat_ky.log", encoding="utf-8")])
    logging.getLogger("httpx").setLevel(logging.WARNING)
    cac_trang = json.loads(Path(a.trang).read_text(encoding="utf-8"))
    try:
        tom_tat, da_gui = chay_mot_luot(a.goc, a.thoi_diem, a.db, cac_trang, a.nguong,
                                        O_DAY / "ket_qua", a.hien)
    except Exception as loi:
        log.error("Lượt chạy hỏng: %s: %s", type(loi).__name__, loi)
        return 1
    in_tom_tat(tom_tat, da_gui)
    trang_thai = {t["trang_thai"] for t in tom_tat}
    if "hong" in trang_thai or None in da_gui.values():
        return 1
    return 2 if "nghi_ngo" in trang_thai else 0


if __name__ == "__main__":
    sys.exit(main())
