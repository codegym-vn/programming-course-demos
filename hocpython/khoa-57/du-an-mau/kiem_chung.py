"""Nghiệm thu toàn tuyến ở chế độ Offline: python kiem_chung.py

Không cần token, không cần Internet. Nếu đã cài httpx, kiểm thêm kênh Live bằng máy chủ giả lập.
"""
import csv
import io
import json
import logging
import tempfile
from datetime import datetime, timedelta
from pathlib import Path

from bao_mat import DinhDangChe, che_nhay_cam, duoc_phep
from bo_phan_tich import doi_tien, phan_tich_update
from bot import Bot
from canh_bao import kiem_tra_ton
from cau_hinh import CauHinh, doc_env, kiem_tra, thu_muc_du_lieu
from dong_bo import BangTinhCSV, dong_bo
from gui_tin import KenhOffline, cho_bao_lau, goi_discord
from lich import Lich, lan_ke_tiep
from so_du_lieu import GIO_VN, So
from suc_khoe import ghi_nhip, ket_luan, sao_luu

DL = thu_muc_du_lieu()
UPDATES = json.loads((DL / "tin_nhan_mau.json").read_text(encoding="utf-8"))["result"]
CH = CauHinh(nguoi_dung={100001, 100002, 100003}, quan_tri={100001})
LUC = datetime(2026, 12, 21, 11, 0, tzinfo=GIO_VN)
dem = {"dat": 0, "hong": 0}


def kiem(ten, thuc_te, ky_vong):
    dat = thuc_te == ky_vong
    dem["dat" if dat else "hong"] += 1
    print(("ĐẠT  " if dat else "HỎNG ") + ten + ("" if dat else f": {thuc_te!r}, cần {ky_vong!r}"))


def dung_bot(tep=":memory:", updates=UPDATES, **k):
    so = So(tep)
    so.nap_san_pham(DL / "san_pham.csv")
    return Bot(CH, so, KenhOffline(updates), **k)


def tin(uid, nguoi, chu, luc):
    return {"update_id": uid, "message": {"message_id": uid, "from": {"id": nguoi},
            "chat": {"id": nguoi}, "date": int(luc.timestamp()), "text": chu}}


def chuong_1():
    print("\nChương 1. Phân tích")
    kho = {f"SP0{i}" for i in range(1, 7)}
    kv = json.loads((DL / "ky_vong_phan_tich.json").read_text(encoding="utf-8"))
    sai = sum(phan_tich_update(u, kho) != {a: b for a, b in k.items() if a not in ("thu_tu", "update_id")}
              for u, k in zip(UPDATES, kv, strict=True))
    kiem("22 tin khớp kết quả kỳ vọng", sai, 0)
    kiem("Tiền viết nhiều kiểu", [doi_tien(x) for x in ("350k", "1.05tr", "1tr29", "267.000", "1.2")],
         [350000, 1050000, 1290000, 267000, None])


def chuong_2():
    print("\nChương 2. Quyền và bí mật")
    q = lambda n, l: duoc_phep(n, l, CH.nguoi_dung, CH.quan_tri)
    kiem("Quyền: chủ, nhân viên, người lạ", [q(100001, "baocao"), q(100003, "baocao"), q(999009, "ton")],
         [True, False, False])
    token = "123456789:" + "A" * 35
    chu = f"POST bot{token}/x https://discord.com/api/webhooks/1/abc gọi 0912345678"
    kiem("Che token, webhook, số điện thoại", che_nhay_cam(chu),
         "POST bot[TOKEN]/x https://discord.com/api/webhooks/[BÍ MẬT] gọi 091****678")
    ra = io.StringIO()
    ghi = logging.Logger("thu")
    tay = logging.StreamHandler(ra)
    tay.setFormatter(DinhDangChe())
    ghi.addHandler(tay)
    try:
        raise ValueError(token)
    except ValueError:
        ghi.exception("hỏng")
    kiem("Traceback cũng được che", token in ra.getvalue(), False)
    kiem("In cấu hình không lộ token", token in repr(CauHinh(token=token)), False)
    kiem("Cấu hình live thiếu biến", kiem_tra(doc_env("CHE_DO=live\n# x\nTELEGRAM_BOT_TOKEN=a")),
         ["Thiếu ALLOWED_USER_IDS", "Thiếu ADMIN_CHAT_IDS"])
    kiem("Discord không nhắc cả máy chủ", goi_discord("@everyone")["allowed_mentions"], {"parse": []})


def chuong_3(tam):
    print("\nChương 3. Sổ và đồng bộ")
    bot = dung_bot(tam / "so.db")
    kiem("Xử lý hộp thư mẫu", bot.chay_mot_vong(), 22)
    b = bot.so.bao_cao("2026-12-21")
    kiem("Báo cáo ngày", b, {"so_don": 6, "thu": 3867000, "chi": 1415000,
                              "theo_tt": {"CK": 3110000, "COD": 490000, "TM": 267000}})
    kiem("Tồn kho", {p["ma"]: p["ton"] for p in bot.so.ton_kho()},
         {"SP01": 4, "SP02": 6, "SP03": 3, "SP04": 10, "SP05": 4, "SP06": 27})
    kiem("Người lạ không nhận được gì", [c for c, _ in bot.kenh.da_gui if c == 999009], [])
    kiem("Hỏi lại thì không còn thư cũ", bot.chay_mot_vong(), 0)
    bot.so.nho("offset", 0)  # giả lập mất offset: cả hộp thư tới lại lần nữa
    bot.chay_mot_vong()
    kiem("Nhận lại cả hộp thư, sổ không đổi", bot.so.bao_cao("2026-12-21"), b)

    class BangHong(BangTinhCSV):
        lan = 0

        def them_dong(self, cac_dong):
            self.lan += 1
            if self.lan == 2:
                raise ConnectionError
            super().them_dong(cac_dong)

    bang = BangHong(tam / "bang.csv")
    kiem("Rớt mạng ở lô 2: đẩy được 5, còn chờ 4",
         (dong_bo(bot.so, bang), len(bot.so.cho_dong_bo(99))), (5, 4))
    kiem("Có mạng lại: đẩy nốt 4", dong_bo(bot.so, bang), 4)
    ids = [r["id"] for r in csv.DictReader(open(bang.tep, encoding="utf-8-sig"))]
    kiem("Bảng tính đủ 9 dòng, không trùng", (len(ids), len(set(ids))), (9, 9))

    bot.xu_ly(tin(600, 100002, "/huy", LUC))
    kiem("Không huỷ được giao dịch quá 10 phút", bot.so.bao_cao("2026-12-21"), b)
    don6 = datetime(2026, 12, 21, 10, 30, tzinfo=GIO_VN)
    bot.xu_ly(tin(601, 100003, "/huy", don6 + timedelta(minutes=5)))
    kiem("Vy huỷ đơn 6 bình: tồn SP01 về 10", bot.so.ton_kho("SP01")[0]["ton"], 10)
    kiem("Có tin báo hồi phục", "[ĐÃ ỔN] SP01" in bot.kenh.da_gui[-1][1], True)
    dong_bo(bot.so, bang)
    cuoi = list(csv.DictReader(open(bang.tep, encoding="utf-8-sig")))[-1]
    kiem("Bảng tính nhận dòng huỷ", (cuoi["ma"], cuoi["trang_thai"]), ("SP01", "HUỶ"))
    return bot


def chuong_4():
    print("\nChương 4. Cảnh báo và lịch")
    bot = dung_bot()
    bot.chay_mot_vong()
    canh_bao = [c for _, c in bot.kenh.da_gui if c.startswith("[")]
    kiem("Đúng một cảnh báo tồn", canh_bao, ["[SẮP HẾT] SP01 Bình giữ nhiệt 500ml: còn 4, ngưỡng 5"])
    gui = []
    luc = datetime(2026, 12, 21, 10, 30, tzinfo=GIO_VN)
    kiem("Trong 6 giờ không báo lại", kiem_tra_ton(bot.so, gui.append, luc + timedelta(hours=5)), 0)
    kiem("Hết cooldown thì nhắc lại", kiem_tra_ton(bot.so, gui.append, luc + timedelta(hours=6)), 1)

    def gui_hong(_):
        raise ConnectionError

    sau = luc + timedelta(hours=13)
    try:
        kiem_tra_ton(bot.so, gui_hong, sau)
    except ConnectionError:
        pass
    kiem("Gửi hỏng thì lần sau vẫn báo", kiem_tra_ton(bot.so, gui.append, sau), 1)

    so_bao = []
    for ten in ("truoc", "sau", "sau"):
        bot.tep_gia = DL / f"gia_nhap_{ten}.json"
        so_bao.append(bot.kiem_gia())
    kiem("Giá nhập: 3 thay đổi, chạy lại không báo trùng", so_bao, [0, 3, 0])

    kiem("Lần báo cáo kế tiếp", [lan_ke_tiep(LUC.replace(hour=h), 21, 0).day for h in (20, 21)], [21, 22])
    lich, chay = Lich(bot.so), []

    def viec(moc):
        chay.append(moc.day)
        if len(chay) == 1:
            raise ConnectionError

    lich.moi_ngay("thu", 21, 0, viec)
    toi = LUC.replace(hour=20, minute=59)
    muc = logging.root.manager.disable
    logging.disable(logging.CRITICAL)
    for phut in (0, 1, 2, 7, 8, 200):
        lich.chay_viec_den_han(toi + timedelta(minutes=phut))
    logging.disable(muc)
    kiem("Việc lỗi được thử lại đúng một lần", chay, [21, 21])
    kiem("Kế hoạch thử lại", [cho_bao_lau(429, 1, 7), cho_bao_lau(503, 1), cho_bao_lau(None, 3),
                               cho_bao_lau(403, 1), cho_bao_lau(503, 4)], [7, 2, 8, None, None])


def chuong_5(bot, tam):
    print("\nChương 5. Vận hành")
    nhip = tam / "nhip.txt"
    ghi_nhip(nhip, LUC)
    kiem("Nhịp tim", [ket_luan(nhip, LUC + timedelta(minutes=p)) for p in (1, 5, 11)],
         ["KHOE", "CHAM", "DA_DUNG"])
    for i in range(9):
        sao_luu(bot.so, tam / "sl", LUC + timedelta(days=i))
    ban = sorted((tam / "sl").glob("*.db"))
    moi = So(ban[-1])
    kiem("Giữ 7 bản sao lưu, mở lại đọc được", (len(ban), moi.bao_cao("2026-12-21")),
         (7, bot.so.bao_cao("2026-12-21")))
    moi.dong()


def kenh_live():
    print("\nKênh Live với máy chủ giả lập")
    try:
        import httpx
    except ImportError:
        print("BỎ QUA vì chưa cài httpx")
        return
    from gui_tin import KenhDiscord, KenhTelegram, LoiGui
    kich_ban = [httpx.Response(200, json={"ok": True, "result": UPDATES[:1]}),
                httpx.Response(429, json={"parameters": {"retry_after": 3}}), httpx.Response(502),
                httpx.Response(200, json={"ok": True, "result": {}}), httpx.Response(401, json={"ok": False}),
                httpx.Response(204)]
    nhan, ngu = [], []

    def may_chu(yeu_cau):
        nhan.append((yeu_cau.url.path.rsplit("/", 1)[-1], json.loads(yeu_cau.content)))
        return kich_ban.pop(0)

    chung = {"transport": httpx.MockTransport(may_chu), "ngu": ngu.append}
    kenh = KenhTelegram("BI-MAT", **chung)
    logging.disable(logging.CRITICAL)
    kiem("getUpdates", kenh.lay_update(501)[0]["update_id"], 501)
    kenh.gui(100003, "Xin chào")
    kiem("Gặp 429 rồi 502: chờ 3 giây, 4 giây rồi gửi được", (ngu, nhan[-1]),
         ([3, 4], ("sendMessage", {"chat_id": 100003, "text": "Xin chào"})))
    try:
        kenh.gui(1, "x")
        loi = ""
    except LoiGui as e:
        loi = str(e)
    kiem("Gặp 401: dừng ngay, không lộ token", loi, "Gửi thất bại, mã 401, sau 1 lần")
    KenhDiscord("https://discord.com/api/webhooks/1/x", **chung).gui("Tồn thấp")
    kiem("Discord trả 204 là thành công", nhan[-1][1]["content"], "Tồn thấp")
    logging.disable(logging.NOTSET)


if __name__ == "__main__":
    logging.basicConfig(level=logging.CRITICAL)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as thu_muc:
        chuong_1()
        chuong_2()
        bot_so = chuong_3(Path(thu_muc))
        chuong_4()
        chuong_5(bot_so, Path(thu_muc))
        bot_so.so.dong()
        kenh_live()
    print(f"\nKết quả: {dem['dat']} đạt, {dem['hong']} hỏng")
    raise SystemExit(dem["hong"] > 0)
