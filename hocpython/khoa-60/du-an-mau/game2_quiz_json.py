"""Game 2 - Đấu trường Đố vui: câu hỏi đọc từ JSON, combo và bảng Top 5.

Chạy: python3 game2_quiz_json.py
"""
import json
import random
from datetime import date
from pathlib import Path

THU_MUC = Path(__file__).resolve().parent
TEP_CAU_HOI = THU_MUC.parent / "du-lieu" / "ngan_hang_cau_hoi.json"
TEP_BANG = THU_MUC / "leaderboard.json"
SO_CAU = 10
TOP = 5


def kiem_tra_cau(cau):
    """Câu dùng được: đủ khoá, bốn lựa chọn A đến D, đáp án nằm trong lựa chọn."""
    if not all(khoa in cau for khoa in ("cau_hoi", "lua_chon", "dap_an")):
        return False
    return sorted(cau["lua_chon"]) == list("ABCD") and cau["dap_an"] in cau["lua_chon"]


def nap_cau_hoi(tep=TEP_CAU_HOI):
    with open(tep, encoding="utf-8") as f:
        return [cau for cau in json.load(f) if kiem_tra_cau(cau)]


def loc(bo_de, mon=""):
    return [cau for cau in bo_de if not mon or cau["mon"] == mon]


def cham(tra_loi, cau):
    return tra_loi.strip().upper() == cau["dap_an"]


def cong_diem(combo):
    """Điểm của câu đúng thứ combo trong chuỗi: 10, 15, 20..."""
    return 10 + 5 * (combo - 1)


def choi(van, doc=input):
    """Hỏi lần lượt các câu trong van. Trả về (điểm, combo dài nhất)."""
    diem = combo = dai_nhat = 0
    for so, cau in enumerate(van, 1):
        print(f"\nCâu {so}/{len(van)}: {cau['cau_hoi']}")
        for chu, noi_dung in cau["lua_chon"].items():
            print(f"  {chu}. {noi_dung}")
        tra_loi = doc("Trả lời (A/B/C/D): ").strip().upper()
        while tra_loi not in cau["lua_chon"]:
            tra_loi = doc("Gõ A, B, C hoặc D: ").strip().upper()
        if cham(tra_loi, cau):
            combo += 1
            dai_nhat = max(dai_nhat, combo)
            diem += cong_diem(combo)
            print(f"Đúng! +{cong_diem(combo)}, combo x{combo}, tổng {diem}")
        else:
            combo = 0
            print(f"Sai rồi. Đáp án là {cau['dap_an']}. {cau.get('giai_thich', '')}")
    return diem, dai_nhat


def doc_bang(tep=TEP_BANG):
    """Chưa có tệp hoặc tệp hỏng thì bắt đầu bằng bảng rỗng."""
    try:
        with open(tep, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []
    except json.JSONDecodeError:
        print("Bảng xếp hạng bị hỏng, game tạo bảng mới.")
        return []


def luu_bang(bang, tep=TEP_BANG):
    with open(tep, "w", encoding="utf-8") as f:
        json.dump(bang, f, ensure_ascii=False, indent=2)


def khoa(nguoi):
    return (-nguoi["diem"], -nguoi["combo"])


def cap_nhat(bang, moi):
    return sorted(bang + [moi], key=khoa)[:TOP]


def in_bang(bang):
    print("\n=== TOP 5 ===")
    for hang, nguoi in enumerate(bang, 1):
        print(f"{hang}. {nguoi['ten']:<15} {nguoi['diem']:>4} điểm  combo {nguoi['combo']}")


def chon_mon(bo_de):
    cac_mon = sorted({cau["mon"] for cau in bo_de})
    print("0. Tổng hợp")
    for so, mon in enumerate(cac_mon, 1):
        print(f"{so}. {mon}")
    chon = input("Chọn môn: ").strip()
    if chon.isdecimal() and 1 <= int(chon) <= len(cac_mon):
        return cac_mon[int(chon) - 1]
    return ""


def main():
    print("ĐẤU TRƯỜNG ĐỐ VUI")
    bo_de = nap_cau_hoi()
    bo_de = loc(bo_de, chon_mon(bo_de))
    van = random.sample(bo_de, min(SO_CAU, len(bo_de)))
    diem, combo = choi(van)
    print(f"\nKết quả: {diem} điểm, combo dài nhất {combo}")
    ten = input("Tên của bạn: ").strip() or "Ẩn danh"
    moi = {"ten": ten, "diem": diem, "combo": combo, "ngay": date.today().isoformat()}
    bang = cap_nhat(doc_bang(), moi)
    luu_bang(bang)
    in_bang(bang)


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\nHẹn gặp lại!")
