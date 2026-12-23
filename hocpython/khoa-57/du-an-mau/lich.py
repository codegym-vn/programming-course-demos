"""Chương 4: việc định kỳ. Mốc chạy lưu trong sổ nên khởi động lại không quên."""
import logging
from datetime import datetime, timedelta

THU_LAI_SAU = timedelta(minutes=5)


def lan_ke_tiep(bay_gio, gio, phut):
    """Mốc gio:phut gần nhất nằm sau bay_gio."""
    moc = bay_gio.replace(hour=gio, minute=phut, second=0, microsecond=0)
    return moc if moc > bay_gio else moc + timedelta(days=1)


class Lich:
    def __init__(self, so):
        self.so, self.viec = so, []

    def moi_ngay(self, ten, gio, phut, ham):
        self.viec.append((ten, lambda t: lan_ke_tiep(t, gio, phut), ham))

    def moi_phut(self, ten, so_phut, ham):
        self.viec.append((ten, lambda t: t + timedelta(minutes=so_phut), ham))

    def chay_viec_den_han(self, bay_gio):
        for ten, tinh, ham in self.viec:
            khoa = f"lich:{ten}"
            hen = self.so.nho_lai(khoa)
            if hen is None:
                self._hen(khoa, tinh(bay_gio))
                continue
            if bay_gio < datetime.fromisoformat(hen["chay_luc"]):
                continue
            moc = datetime.fromisoformat(hen["moc"])
            try:
                ham(moc)  # truyền mốc hẹn: báo cáo chạy trễ qua nửa đêm vẫn đúng ngày
            except Exception as loi:  # một việc hỏng không kéo đổ cả bot
                logging.error("Việc %s lỗi (%s), sẽ thử lại", ten, type(loi).__name__)
                self._hen(khoa, moc, bay_gio + THU_LAI_SAU)
            else:
                self._hen(khoa, tinh(bay_gio))

    def _hen(self, khoa, moc, chay_luc=None):
        self.so.nho(khoa, {"moc": moc.isoformat(),
                           "chay_luc": (chay_luc or moc).isoformat()})
