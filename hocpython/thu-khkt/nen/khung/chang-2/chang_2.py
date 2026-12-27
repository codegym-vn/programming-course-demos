"""Chạy lần thử của em.   python chang_2.py

Đặt LOI cho đúng lối em đang làm:
  "tap-duot"  dùng kho tài liệu của khoá: máy chạy hai cách tìm trên câu hỏi em tự viết,
              rồi ghi từng kết quả vào so-do/so-do.csv
  "du-an"     dự án của em: em tự ghi số đo vào so-do/so-do.csv, máy chỉ đọc và tóm tắt
"""
import sys
from datetime import date

import so_lieu

LOI = "tap-duot"

# ----- Lối tập dượt: em viết hai hàm dưới đây -----
TEN_CU = "đối chứng"
TEN_MOI = "cách mới"


def cach_cu(cau):
    """Đối chứng. Nhận câu hỏi, trả danh sách mã đoạn, đoạn khớp nhất đứng đầu."""
    # TODO: gọi hàm tim trong cong_cu.py với kho.KHO
    return []


def cach_moi(cau):
    """Cách mới của em. Chỉ đổi MỘT thứ so với cách cũ."""
    # TODO
    return []


# ----- Phần dưới đã viết sẵn, không cần sửa -----
def tap_duot():
    import kho
    canh_bao, da_co, ra = [], {}, []
    for ten, phan in (("cau-chinh.csv", "phần chỉnh"), ("cau-bao-cao.csv", "phần báo cáo")):
        tep = so_lieu.tim_tep(so_lieu.GOC, ten)
        dong = so_lieu.doc_bang(tep, canh_bao) if tep else []
        print(f"{ten}: {len(dong)} câu")
        for d in dong:
            ma, cau, dung = d.get("ma", ""), d.get("cau", ""), d.get("dap_an", "").upper()
            if dung not in kho.KHO:
                canh_bao.append(f"{ten}, câu {ma}: dap_an phải là mã đoạn từ D01 tới D40")
                continue
            if so_lieu.gon(cau) in da_co:
                canh_bao.append(f"{ten}, câu {ma} trùng với câu {da_co[so_lieu.gon(cau)]}")
            da_co[so_lieu.gon(cau)] = ma
            for nhom, ham in ((TEN_CU, cach_cu), (TEN_MOI, cach_moi)):
                doan = list(ham(cau))[:1]
                ra.append({"ma": ma, "ngay": date.today().isoformat(), "nhom": nhom,
                           "ket_qua": int(doan == [dung]), "dieu_kien": phan, "nguoi": "máy chạy", "loai": "đo thật",
                           "ghi_chu": f"cần {dung}, ra {doan[0] if doan else 'không có'}"})
    cu = so_lieu.tim_tep(so_lieu.SO_DO, "so-do.csv")
    if cu and any(d.get("nguoi") != "máy chạy" for d in so_lieu.doc_bang(cu)):
        canh_bao.append("so-do.csv có dòng em tự ghi nên máy không ghi đè. Dự án của em thì đặt LOI = \"du-an\"")
    elif ra:
        # Kết quả không đổi thì giữ ngày đo cũ, để ngày trong bảng khớp với nhật kí
        khoa = lambda d: tuple(so_lieu.nfc(str(d.get(c, ""))) for c in ("ma", "nhom", "dieu_kien", "ket_qua", "ghi_chu"))
        ngay_cu = {khoa(d): d["ngay"] for d in so_lieu.doc_bang(cu)} if cu else {}
        for d in ra:
            d["ngay"] = ngay_cu.get(khoa(d), d["ngay"])
        so_lieu.ghi_bang(so_lieu.SO_DO / "so-do.csv", ra)
        print("Đã ghi", len(ra), "dòng vào so-do/so-do.csv. Đừng sửa tay tệp này.")
    else:
        canh_bao.append("chưa có câu hỏi nào. Viết câu vào cau-chinh.csv và cau-bao-cao.csv")
    return canh_bao


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    if LOI not in ("tap-duot", "du-an"):
        sys.exit('LOI phải là "tap-duot" hoặc "du-an"')
    print("Lối:", LOI)
    canh_bao = tap_duot() if LOI == "tap-duot" else []
    dong = [d for t in so_lieu.cac_tep_so() for d in so_lieu.soi_bang(t, canh_bao)]
    if not dong:
        canh_bao.append("chưa có số đo nào trong so-do")
    else:
        print()
        cot, bang = so_lieu.tom_tat(dong)
        print(so_lieu.bang_md(cot, bang))
        if len({so_lieu.gon(d["nhom"]) for d in dong}) < 2:
            canh_bao.append("mới có một nhóm. Nếu em so với mức đạt đã chốt trong kế hoạch thì không sao, còn không thì chưa có gì để so")
    for c in dict.fromkeys(canh_bao):
        print("CẦN XEM:", c)


if __name__ == "__main__":
    main()
