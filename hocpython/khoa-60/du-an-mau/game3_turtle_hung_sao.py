"""Game 3 - Hứng Sao: phím mũi tên trái, phải để hứng sao và né thiên thạch.

Chạy: python3 game3_turtle_hung_sao.py [Dễ|Vừa|Khó]
Phần luật chơi không đụng tới turtle, nên kiểm thử được mà không mở cửa sổ.
"""
import math
import random
import sys

TRAI, PHAI = -180, 180
DINH, DAY = 180, -200
GIO_Y = -170
BUOC = 20
NHIP_MS = 40
TRAN_TOC_DO = 12
CAU_HINH = {
    "Dễ": {"toc_do": 4, "mang": 5, "ban_kinh": 30},
    "Vừa": {"toc_do": 6, "mang": 3, "ban_kinh": 25},
    "Khó": {"toc_do": 9, "mang": 2, "ban_kinh": 20},
}


# ----- Luật chơi -----
def kep(x):
    return max(TRAI, min(PHAI, x))


def va_cham(x1, y1, x2, y2, ban_kinh):
    return math.hypot(x1 - x2, y1 - y2) <= ban_kinh


def toc_do(goc, diem):
    return min(TRAN_TOC_DO, goc + diem // 5)


def tha(ngau_nhien=random):
    return [ngau_nhien.randint(-170, 170), DINH]


def van_moi(muc, ngau_nhien=random):
    return {
        "cau_hinh": CAU_HINH[muc], "diem": 0, "mang": CAU_HINH[muc]["mang"],
        "gio_x": 0, "sao": tha(ngau_nhien), "da": tha(ngau_nhien),
    }


def di_chuyen(game, buoc):
    if game["mang"] > 0:
        game["gio_x"] = kep(game["gio_x"] + buoc)


def tinh_nhip(game, ngau_nhien=random):
    """Tính một nhịp: cho sao và thiên thạch rơi, xét va chạm, cập nhật điểm và mạng."""
    ch = game["cau_hinh"]
    roi = toc_do(ch["toc_do"], game["diem"])
    for ten in ("sao", "da"):
        vat = game[ten]
        vat[1] -= roi
        cham = va_cham(vat[0], vat[1], game["gio_x"], GIO_Y, ch["ban_kinh"])
        mat = vat[1] < DAY
        if ten == "sao" and cham:
            game["diem"] += 1
        elif (ten == "sao" and mat) or (ten == "da" and cham):
            game["mang"] = max(0, game["mang"] - 1)
        if cham or mat:
            game[ten] = tha(ngau_nhien)


# ----- Phần hình: chỉ chạy khi mở game -----
def chay(muc="Vừa"):
    import turtle

    man_hinh = turtle.Screen()
    man_hinh.setup(420, 420)
    man_hinh.title("Hứng Sao")
    man_hinh.bgcolor("midnightblue")
    man_hinh.tracer(0)

    def tao_nhan_vat(hinh, mau, x, y):
        nv = turtle.Turtle()
        nv.shape(hinh)
        nv.color(mau)
        nv.penup()
        nv.goto(x, y)
        return nv

    game = van_moi(muc)
    gio = tao_nhan_vat("square", "orange", 0, GIO_Y)
    sao = tao_nhan_vat("circle", "gold", *game["sao"])
    da = tao_nhan_vat("triangle", "tomato", *game["da"])
    bang = tao_nhan_vat("square", "white", -180, 165)
    bang.hideturtle()

    def ve():
        gio.goto(game["gio_x"], GIO_Y)
        sao.goto(*game["sao"])
        da.goto(*game["da"])
        bang.clear()
        bang.goto(-180, 165)
        bang.write(f"Điểm: {game['diem']}   Mạng: {game['mang']}", font=("Arial", 14, "bold"))
        if game["mang"] <= 0:
            bang.goto(0, 0)
            bang.write(f"HẾT GIỜ! Điểm: {game['diem']}", align="center", font=("Arial", 22, "bold"))
        man_hinh.update()

    def mot_nhip():
        tinh_nhip(game)
        ve()
        if game["mang"] > 0:
            man_hinh.ontimer(mot_nhip, NHIP_MS)

    man_hinh.onkeypress(lambda: di_chuyen(game, -BUOC), "Left")
    man_hinh.onkeypress(lambda: di_chuyen(game, BUOC), "Right")
    man_hinh.listen()
    mot_nhip()
    turtle.done()


if __name__ == "__main__":
    muc_chon = sys.argv[1] if len(sys.argv) > 1 else "Vừa"
    if muc_chon not in CAU_HINH:
        sys.exit("Mức chơi phải là: " + ", ".join(CAU_HINH))
    chay(muc_chon)
