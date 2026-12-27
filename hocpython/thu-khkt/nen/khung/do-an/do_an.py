"""Phân tích số đo của em.   python do_an.py

Máy đọc so-do/so-do.csv, dùng hàm trong cong_cu.py của em. Thiếu hàm nào thì dùng bản có sẵn và nói rõ.
"""
import sys

import so_lieu

try:
    import cong_cu
except Exception as loi:
    cong_cu = None
    print("Không dùng được cong_cu.py:", type(loi).__name__, loi)

# ----- Em điền năm dòng này theo đúng tên trong so-do.csv -----
TEP = "so-do.csv"
CU = "đối chứng"
MOI = "cách mới"
DIEU_KIEN = ""       # để trống là lấy mọi điều kiện
KIEU = "cap"         # "cap": mỗi mã thử cả hai cách; "nhom": hai nhóm khác nhau;
                     # "muc-dat": một cách làm, so với mức đã chốt trong kế hoạch


# ----- Phần dưới đã viết sẵn. Muốn phân tích thêm thì viết hàm mới rồi gọi trong main -----
def ham(ten):
    if cong_cu is not None and hasattr(cong_cu, ten):
        print(f"  ({ten}: hàm của em)")
        return getattr(cong_cu, ten)
    print(f"  ({ten}: bản có sẵn của khung)")
    return getattr(so_lieu, ten)


def so_theo_cap(dong):
    moi, cu, le, lan = so_lieu.ghep_cap(dong, MOI, CU, DIEU_KIEN)
    if not moi:
        sys.exit("Không có mã nào thử cả hai cách. Xem lại CU, MOI, DIEU_KIEN, hoặc đặt KIEU = \"nhom\"")
    if le:
        print(f"CẦN XEM: {le} mã chỉ có ở một cách, không so được. Nêu con số này trong bài.")
    if lan:
        print(f"CẦN XEM: có {lan} lần đo lặp lại cùng mã, cùng cách. Máy chỉ lấy lần cuối.")
    dung_sai = set(moi + cu) <= {0, 1}
    print(f"Số mã thử cả hai cách: {len(moi)}")
    if dung_sai:
        print(f"{CU}: đúng {sum(cu):.0f}/{len(cu)}")
        print(f"{MOI}: đúng {sum(moi):.0f}/{len(moi)}")
        cu, moi = [x == 1 for x in cu], [x == 1 for x in moi]
        a, b = ham("so_cap")(cu, moi)
        print(f"Chỉ {MOI} đúng: {a}. Chỉ {CU} đúng: {b}")
    else:
        for ten, ds in ((CU, cu), (MOI, moi)):
            print(f"{ten}: trung bình {so_lieu.viet_so(sum(ds) / len(ds))}")
        a, b = so_lieu.so_cap(cu, moi)
        print(f"{MOI} lớn hơn ở {a} mã, {CU} lớn hơn ở {b} mã, bằng nhau {len(cu) - a - b} mã")
    print("p (đồng xu, hai phía) =", so_lieu.viet_p(ham("p_dong_xu")(a, b)))


def so_hai_nhom(dong):
    a, b = ([d["so"] for d in so_lieu.loc(dong, n, DIEU_KIEN) if d["so"] is not None] for n in (MOI, CU))
    if not a or not b:
        sys.exit("Có nhóm chưa có số đo. Xem lại CU, MOI, DIEU_KIEN")
    for ten, ds in ((CU, b), (MOI, a)):
        print(f"{ten}: {len(ds)} số đo, trung bình {so_lieu.viet_so(sum(ds) / len(ds))}, "
              f"nhỏ nhất {so_lieu.viet_so(min(ds))}, lớn nhất {so_lieu.viet_so(max(ds))}")
    print("p (trộn nhãn 2.000 lần) =", so_lieu.viet_p(ham("p_hoan_vi")(a, b, 2000, 2027)))


def so_muc_dat(dong):
    so = [d["so"] for d in so_lieu.loc(dong, MOI, DIEU_KIEN) if d["so"] is not None]
    if not so:
        sys.exit("Nhóm ghi ở MOI chưa có số đo. Xem lại MOI, DIEU_KIEN")
    if set(so) <= {0, 1}:
        print(f"{MOI}: đạt {sum(so):.0f}/{len(so)}")
    else:
        print(f"{MOI}: {len(so)} số đo, trung bình {so_lieu.viet_so(sum(so) / len(so))}, "
              f"nhỏ nhất {so_lieu.viet_so(min(so))}, lớn nhất {so_lieu.viet_so(max(so))}")
    print("Đặt số này cạnh mức đạt đã chốt trong ke-hoach.md. Kiểu này không tính p.")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    canh_bao = []
    tep = so_lieu.tim_tep(so_lieu.SO_DO, TEP)
    dong = so_lieu.soi_bang(tep, canh_bao) if tep else []
    for c in canh_bao:
        print("CẦN XEM:", c)
    if not dong:
        sys.exit(f"Chưa đọc được số nào từ so-do/{TEP}")
    if any(so_lieu.gon(d["loai"]) == "giả lập" for d in dong):
        print("CÓ DỮ LIỆU GIẢ LẬP trong bảng này. Phải ghi rõ ở mọi chỗ dùng số.")
    if DIEU_KIEN:
        print("Điều kiện:", DIEU_KIEN)
    if KIEU == "cap":
        so_theo_cap(dong)
    elif KIEU == "nhom":
        so_hai_nhom(dong)
    elif KIEU == "muc-dat":
        so_muc_dat(dong)
    else:
        sys.exit('KIEU phải là "cap", "nhom" hoặc "muc-dat"')


if __name__ == "__main__":
    main()
