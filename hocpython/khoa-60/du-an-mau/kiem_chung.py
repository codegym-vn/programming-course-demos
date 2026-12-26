"""Kiểm chứng ba game mà không cần người chơi và không mở cửa sổ đồ hoạ.

Chạy: python3 kiem_chung.py
"""
import contextlib
import io
import json
import random
import tempfile
from pathlib import Path

import game1_wordle as g1
import game2_quiz_json as g2
import game3_turtle_hung_sao as g3

ket_qua = []


def kiem(ten, thuc_te, mong_doi):
    dat = thuc_te == mong_doi
    ket_qua.append(dat)
    print("ĐẠT" if dat else "LỖI", "-", ten, "" if dat else f"| ra {thuc_te!r}, cần {mong_doi!r}")


def choi_gia(ham, *doi_so, go):
    """Chạy một ván với các câu trả lời soạn sẵn, giấu phần in ra."""
    hang_doi = iter(go)
    with contextlib.redirect_stdout(io.StringIO()):
        kq = ham(*doi_so, doc=lambda _="": next(hang_doi))
    return kq, len(list(hang_doi))


print("Game 1: Đoán Chữ Bí Mật")
kho = g1.nap_tu()
kiem("48 từ, đều 5 chữ cái và không trùng",
     (len(kho), len({m["tu"] for m in kho}), {g1.kiem_tra_tu(m["tu"]) for m in kho}), (48, 48, {""}))
kiem("đoán trúng hết", g1.phan_hoi("TIGER", "TIGER"), "[X]" * 5)
kiem("SHEEP và SMILE: chữ E lặp chỉ sáng một ô", g1.phan_hoi("SHEEP", "SMILE"), "[X][_][?][_][_]")
sai = ["TRAIN", "BREAD", "CLOUD", "MOUSE", "GREEN", "HAPPY"]
kiem("sai cả 6 lượt thì thua", choi_gia(g1.choi, "TIGER", go=sai), (0, 0))
kiem("đúng ở lượt 6 vẫn thắng", choi_gia(g1.choi, "TIGER", go=sai[:5] + ["TIGER"]), (6, 0))
kiem("gõ sai kiểu không mất lượt", choi_gia(g1.choi, "TIGER", go=["TI", "12345", "", "tiger "]), (1, 0))
da_choi, thu_tu = set(), []
while g1.tu_con_lai(kho, da_choi):
    tu = random.choice(g1.tu_con_lai(kho, da_choi))["tu"]
    da_choi.add(tu)
    thu_tu.append(tu)
kiem("chơi 48 ván không từ nào lặp", (len(thu_tu), len(set(thu_tu))), (48, 48))

print("\nGame 2: Đấu trường Đố vui")
bo_de = g2.nap_cau_hoi()
kiem("30 câu đều hợp lệ", len(bo_de), 30)
van = random.sample(bo_de, 5)
kiem("một ván không lặp câu", len({c["cau_hoi"] for c in van}), 5)
dung = [c["dap_an"] for c in van]
sai_cau_4 = "A" if dung[3] != "A" else "B"
kiem("đúng đúng đúng sai đúng được 55 điểm, combo 3",
     choi_gia(g2.choi, van, go=dung[:3] + [sai_cau_4, dung[4]]), ((55, 3), 0))
kiem("gõ thường và gõ ngoài A đến D",
     choi_gia(g2.choi, van[:1], go=["z", "", f" {dung[0].lower()} "]), ((10, 1), 0))
with tempfile.TemporaryDirectory() as thu_muc:
    tep = Path(thu_muc) / "leaderboard.json"
    kiem("chưa có tệp thì bảng rỗng", g2.doc_bang(tep), [])
    bang = []
    for ten, diem, combo in [("An", 50, 2), ("Bo", 80, 3), ("Chi", 80, 5), ("Du", 10, 1), ("Em", 95, 4), ("Gia", 60, 3)]:
        bang = g2.cap_nhat(g2.doc_bang(tep), {"ten": ten, "diem": diem, "combo": combo})
        g2.luu_bang(bang, tep)
    doc_lai = g2.doc_bang(tep)
    kiem("Top 5 đúng thứ tự sau khi đọc lại từ tệp", [p["ten"] for p in doc_lai], ["Em", "Chi", "Bo", "Gia", "An"])
    tep.write_text("[{hỏng", encoding="utf-8")
    with contextlib.redirect_stdout(io.StringIO()):
        kiem_hong = g2.doc_bang(tep)
    kiem("tệp hỏng không làm game dừng", kiem_hong, [])
mau = json.loads((g2.TEP_CAU_HOI.parent / "leaderboard_mau.json").read_text(encoding="utf-8"))
kiem("leaderboard_mau.json đã đúng thứ tự", sorted(mau, key=g2.khoa), mau)

print("\nGame 3: Hứng Sao (không mở cửa sổ)")
kiem("kẹp vị trí trong khung", [g3.kep(x) for x in (-999, -180, 0, 200)], [-180, -180, 0, 180])
kiem("cách đúng 25 là chạm", g3.va_cham(15, -150, 0, -170, 25), True)
kiem("cách xa hơn 25 là chưa chạm", g3.va_cham(15, -130, 0, -170, 25), False)
kiem("thẳng hàng dọc nhưng ở trên cao thì chưa chạm", g3.va_cham(0, 180, 0, -170, 25), False)
kiem("tốc độ tăng dần và có trần", [g3.toc_do(6, d) for d in (0, 5, 30, 500)], [6, 7, 12, 12])


class CoDinh:
    """Thay random để sao và thiên thạch luôn xuất hiện ở chỗ định trước."""

    def __init__(self, *cac_x):
        self.cac_x = list(cac_x)

    def randint(self, a, b):
        return self.cac_x.pop(0) if len(self.cac_x) > 1 else self.cac_x[0]


def chay_toi_khi(game, rnd, dung):
    nhip = 0
    while not dung(game) and nhip < 5000:
        g3.tinh_nhip(game, rnd)
        nhip += 1
    return nhip


rnd = CoDinh(0, 170)  # sao thẳng giỏ, thiên thạch ở mép phải
game = g3.van_moi("Vừa", rnd)
nhip = chay_toi_khi(game, rnd, lambda g: g["diem"] == 1)
kiem("hứng được sao đầu tiên, không mất mạng", (game["diem"], game["mang"], nhip), (1, 3, 55))
rnd = CoDinh(170, 0, 170)  # sao ở mép phải, thiên thạch rơi trúng giỏ
game = g3.van_moi("Vừa", rnd)
chay_toi_khi(game, rnd, lambda g: g["mang"] == 2)
kiem("trúng thiên thạch mất một mạng, không có điểm", (game["mang"], game["diem"]), (2, 0))
rnd = CoDinh(170)
game = g3.van_moi("Khó", rnd)
chay_toi_khi(game, rnd, lambda g: g["mang"] == 0)
g3.di_chuyen(game, 20)
kiem("bỏ lỡ sao tới hết mạng, giỏ đứng yên", (game["mang"], game["diem"], game["gio_x"]), (0, 0, 0))
for muc, ch in g3.CAU_HINH.items():
    lo = 0
    for diem in range(0, 60):
        roi, y = g3.toc_do(ch["toc_do"], diem), g3.DINH
        while y >= g3.DAY and not g3.va_cham(0, y, 0, g3.GIO_Y, ch["ban_kinh"]):
            y -= roi
        lo += y < g3.DAY
    kiem(f"mức {muc}: sao thẳng giỏ không bao giờ bay xuyên", lo, 0)

print(f"\n{sum(ket_qua)}/{len(ket_qua)} đạt")
raise SystemExit(0 if all(ket_qua) else 1)
