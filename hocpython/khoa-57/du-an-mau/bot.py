"""Chương 2 đến 4: ghép phân tích, quyền, sổ và cảnh báo thành một con bot."""
import json
import logging
from datetime import datetime

from bao_mat import duoc_phep
from bo_phan_tich import phan_tich_tin
from canh_bao import kiem_tra_gia, kiem_tra_ton, tien
from dong_bo import dong_bo
from lich import Lich
from so_du_lieu import GIO_VN


class Bot:
    def __init__(self, cau_hinh, so, kenh, bang_tinh=None, discord=None, tep_gia=None):
        self.ch, self.so, self.kenh = cau_hinh, so, kenh
        self.bang_tinh, self.discord, self.tep_gia = bang_tinh, discord, tep_gia
        self.kho = so.kho()
        self.dinh_tuyen = {"don": self.lenh_don, "chi": self.lenh_chi, "ton": self.lenh_ton,
                           "huy": self.lenh_huy, "baocao": self.lenh_bao_cao}
        self.lich = Lich(so)
        self.lich.moi_ngay("bao_cao", 21, 0, self.gui_bao_cao)
        self.lich.moi_phut("ton_kho", 15, lambda moc: self.kiem_ton(datetime.now(GIO_VN)))
        if tep_gia:
            self.lich.moi_phut("gia_nhap", 60, lambda moc: self.kiem_gia())
        if bang_tinh:
            self.lich.moi_phut("dong_bo", 1, lambda moc: dong_bo(so, bang_tinh))

    # ----- nhận và trả lời -----
    def xu_ly(self, update):
        """Xử lý một update. Trả về câu trả lời, None nếu bot im lặng."""
        tin = update.get("message")
        if not tin or not tin.get("text") or "from" not in tin:
            return None
        nguoi, chat_id = tin["from"]["id"], tin["chat"]["id"]
        luc = datetime.fromtimestamp(tin["date"], GIO_VN)
        lenh, du_lieu, tham_so, loi = phan_tich_tin(tin["text"], self.kho)
        if not duoc_phep(nguoi, lenh, self.ch.nguoi_dung, self.ch.quan_tri):
            if nguoi not in self.ch.nguoi_dung | self.ch.quan_tri:
                logging.warning("Chặn người lạ …%s", str(nguoi)[-3:])
                return None  # không trả lời, để người lạ không biết bot đang sống
            tra_loi = "Lệnh này chỉ dành cho chủ tiệm."
        elif loi:
            tra_loi = "\n".join("- " + x for x in loi)
        else:
            tra_loi = self.dinh_tuyen[lenh](update["update_id"], luc, nguoi, du_lieu, tham_so)
        if tra_loi:
            self.kenh.gui(chat_id, tra_loi)
        if lenh in ("don", "huy") and not loi:
            self.kiem_ton(luc)
        return tra_loi

    def chay_mot_vong(self):
        """Lấy thư mới, xử lý từng thư rồi mới lưu offset. Trả về số thư."""
        updates = self.kenh.lay_update(self.so.nho_lai("offset", 0))
        for u in updates:
            try:
                self.xu_ly(u)
            except Exception:  # một tin hỏng không được chặn các tin sau
                logging.exception("Lỗi khi xử lý update %s", u.get("update_id"))
            self.so.nho("offset", max(self.so.nho_lai("offset", 0), u["update_id"] + 1))
        return len(updates)

    # ----- các lệnh -----
    def lenh_don(self, update_id, luc, nguoi, d, _):
        if not self.so.ghi(update_id, luc, nguoi, "don", d):
            return None  # tin lặp: đã ghi và đã trả lời từ lần trước
        ton = self.so.ton_kho(d["ma"])[0]
        return (f"Đã ghi {d['so_luong']} {ton['ten']}, {tien(d['thanh_tien'])}, "
                f"{d['thanh_toan']}. Còn {ton['ton']}.")

    def lenh_chi(self, update_id, luc, nguoi, d, _):
        if not self.so.ghi(update_id, luc, nguoi, "chi", d):
            return None
        return f"Đã ghi chi {d['noi_dung']}: {tien(d['so_tien'])}"

    def lenh_ton(self, _id, _luc, _nguoi, _d, tham_so):
        ma = tham_so[0].upper() if tham_so else None
        if ma and ma not in self.kho:
            return f"Không có mã {ma}"
        return "\n".join(f"{p['ma']} {p['ten']}: {p['ton']}" + (" (!)" if p["ton"] < p["nguong"] else "")
                         for p in self.so.ton_kho(ma))

    def lenh_huy(self, _id, luc, nguoi, _d, _):
        g = self.so.huy_gan_nhat(nguoi, luc)
        if g is None:
            return "Không có giao dịch nào của bạn trong 10 phút qua."
        return f"Đã huỷ: {g['ma'] or g['noi_dung']}, {tien(g['so_tien'])}"

    def lenh_bao_cao(self, _id, luc, _nguoi, _d, _):
        return self.soan_bao_cao(luc)

    def soan_bao_cao(self, luc):
        b = self.so.bao_cao(luc.date().isoformat())
        dong = [f"BÁO CÁO {luc:%d/%m/%Y}", f"Số đơn: {b['so_don']}", f"Thu: {tien(b['thu'])}"]
        dong += [f"  {tt}: {tien(x)}" for tt, x in b["theo_tt"].items()]
        return "\n".join(dong + [f"Chi: {tien(b['chi'])}", f"Chênh lệch: {tien(b['thu'] - b['chi'])}"])

    # ----- chủ động nhắn -----
    def thong_bao(self, chu):
        """Gửi cho quản trị. Discord là kênh phụ: hỏng thì ghi log, không gửi lại cả hai."""
        for chat_id in sorted(self.ch.quan_tri):
            self.kenh.gui(chat_id, chu)
        if self.discord:
            try:
                self.discord.gui(chu)
            except Exception as loi:
                logging.warning("Discord lỗi: %s", type(loi).__name__)

    def kiem_ton(self, luc):
        try:
            return kiem_tra_ton(self.so, self.thong_bao, luc)
        except Exception as loi:
            logging.warning("Chưa gửi được cảnh báo tồn: %s", type(loi).__name__)
            return 0

    def kiem_gia(self):
        gia = json.loads(self.tep_gia.read_text(encoding="utf-8"))["gia"]
        return kiem_tra_gia(self.so, gia, self.thong_bao)

    def gui_bao_cao(self, moc):
        self.thong_bao(self.soan_bao_cao(moc))
