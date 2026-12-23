"""Game 1 - Đoán Chữ Bí Mật: đoán từ tiếng Anh 5 chữ cái trong 6 lượt.

Chạy: python3 game1_wordle.py
[X] đúng chữ đúng chỗ   [?] có chữ này nhưng sai chỗ   [_] không có
"""
import json
import random
from pathlib import Path

TEP_TU = Path(__file__).resolve().parent.parent / "du-lieu" / "tu_dien_wordle.json"
SO_LUOT = 6
SO_CHU = 5


def nap_tu(tep=TEP_TU):
    with open(tep, encoding="utf-8") as f:
        kho = json.load(f)["tu_vung"]
    for muc in kho:
        muc["tu"] = muc["tu"].upper()
    return kho


def phan_hoi(doan, bi_mat):
    """Chấm hai pha để chữ lặp không bị tính thừa."""
    o = ["[_]"] * SO_CHU
    kho = list(bi_mat)
    for i in range(SO_CHU):  # pha 1: đúng chữ, đúng chỗ
        if doan[i] == bi_mat[i]:
            o[i] = "[X]"
            kho.remove(doan[i])
    for i in range(SO_CHU):  # pha 2: đúng chữ, sai chỗ
        if o[i] != "[X]" and doan[i] in kho:
            o[i] = "[?]"
            kho.remove(doan[i])
    return "".join(o)


def kiem_tra_tu(doan):
    """Trả về lời nhắc khi từ gõ vào chưa hợp lệ, chuỗi rỗng khi hợp lệ."""
    if len(doan) != SO_CHU:
        return f"Từ phải có đúng {SO_CHU} chữ cái."
    if not (doan.isascii() and doan.isalpha()):
        return "Chỉ dùng chữ cái tiếng Anh từ A đến Z."
    return ""


def cap_nhat(ban_phim, doan, dau):
    """Ghi lại dấu tốt nhất từng thấy của mỗi chữ cái."""
    hang = {"[_]": 0, "[?]": 1, "[X]": 2}
    for i, chu in enumerate(doan):
        o = dau[3 * i:3 * i + 3]
        if chu not in ban_phim or hang[o] > hang[ban_phim[chu]]:
            ban_phim[chu] = o


def ve_bang(lich_su):
    for doan, dau in lich_su:
        print("   ", "  ".join(doan))
        print("   ", dau)


def tu_con_lai(kho, da_choi):
    return [muc for muc in kho if muc["tu"] not in da_choi]


def choi(bi_mat, doc=input):
    """Chơi một ván. Trả về số lượt đã dùng khi thắng, 0 khi thua."""
    lich_su = []
    ban_phim = {}
    while len(lich_su) < SO_LUOT:
        doan = doc(f"Lượt {len(lich_su) + 1}/{SO_LUOT}: ").strip().upper()
        loi = kiem_tra_tu(doan)
        if loi:
            print(loi, "Lượt này không bị tính.")
            continue
        dau = phan_hoi(doan, bi_mat)
        lich_su.append((doan, dau))
        cap_nhat(ban_phim, doan, dau)
        ve_bang(lich_su)
        if doan == bi_mat:
            return len(lich_su)
        loai = sorted(chu for chu in ban_phim if ban_phim[chu] == "[_]")
        print("Chữ đã loại:", " ".join(loai) or "chưa có")
    return 0


def main():
    kho = nap_tu()
    da_choi = set()
    thang = 0
    print("ĐOÁN CHỮ BÍ MẬT - từ tiếng Anh 5 chữ cái, 6 lượt đoán")
    while True:
        con = tu_con_lai(kho, da_choi)
        if not con:
            print("Bạn đã chơi hết kho từ. Quá đỉnh!")
            break
        muc = random.choice(con)
        da_choi.add(muc["tu"])
        print("\nGợi ý chủ đề:", muc["chu_de"])
        luot = choi(muc["tu"])
        if luot:
            thang += 1
            print(f"Chính xác sau {luot} lượt!")
        else:
            print("Hết lượt! Từ bí mật là", muc["tu"])
        print(f"{muc['tu']} nghĩa là: {muc['nghia']}")
        print(f"Đã thắng {thang}/{len(da_choi)} ván")
        if input("Chơi tiếp? (c/k): ").strip().lower() != "c":
            break


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\nHẹn gặp lại!")
