"""Chương 4: phát hiện biến động, chống trùng, cooldown và báo hồi phục."""
from datetime import datetime, timedelta

COOLDOWN = timedelta(hours=6)
DEM_HOI_PHUC = 2       # tồn phải vượt ngưỡng thêm 2 mới coi là đã hồi phục
NGUONG_GIA = 5         # phần trăm


def tien(n):
    return f"{n:,}".replace(",", ".") + "đ"


def muc_ton(ton, nguong):
    if ton <= 0:
        return "HET_HANG"
    if ton < nguong:
        return "SAP_HET"
    return "BINH_THUONG"


def so_sanh_gia(truoc, sau):
    """Danh sách (mã, câu mô tả) cho thay đổi đáng báo."""
    kq = []
    for ma in sorted(truoc.keys() | sau.keys()):
        if ma not in sau:
            kq.append((ma, f"{ma}: nhà cung cấp không còn báo giá"))
        elif ma not in truoc:
            kq.append((ma, f"{ma}: mặt hàng mới, giá {tien(sau[ma])}"))
        else:
            pt = (sau[ma] - truoc[ma]) / truoc[ma] * 100
            if abs(pt) >= NGUONG_GIA:
                kq.append((ma, f"{ma}: {tien(truoc[ma])} -> {tien(sau[ma])} ({pt:+.1f}%)"))
    return kq


def quyet_dinh(cu, muc, ton, nguong, bay_gio):
    """Trả về 'BAO', 'HOI_PHUC' hoặc None từ trạng thái cũ và mức hiện tại."""
    muc_cu = cu["muc"] if cu else "BINH_THUONG"
    if muc == "BINH_THUONG":
        if muc_cu != "BINH_THUONG" and ton >= nguong + DEM_HOI_PHUC:
            return "HOI_PHUC"
        return None
    if muc != muc_cu:
        return "BAO"
    if bay_gio - datetime.fromisoformat(cu["luc"]) >= COOLDOWN:
        return "BAO"
    return None


def kiem_tra_ton(so, gui, bay_gio):
    """Chỉ lưu trạng thái sau khi gui() chạy xong, nên gửi lỗi thì lần sau báo lại."""
    da_bao = 0
    for sp in so.ton_kho():
        khoa = f"ton:{sp['ma']}"
        muc = muc_ton(sp["ton"], sp["nguong"])
        viec = quyet_dinh(so.nho_lai(khoa), muc, sp["ton"], sp["nguong"], bay_gio)
        if viec is None:
            continue
        dau = {"HET_HANG": "HẾT HÀNG", "SAP_HET": "SẮP HẾT"}.get(muc, "ĐÃ ỔN")
        gui(f"[{dau}] {sp['ma']} {sp['ten']}: còn {sp['ton']}, ngưỡng {sp['nguong']}")
        so.nho(khoa, {"muc": muc, "luc": bay_gio.isoformat()})
        da_bao += 1
    return da_bao


def kiem_tra_gia(so, gia_moi, gui):
    """So giá mới với ảnh chụp đã lưu, báo một tin gộp rồi thay ảnh chụp."""
    truoc = so.nho_lai("gia_nhap")
    if truoc is None:
        so.nho("gia_nhap", gia_moi)
        return 0
    thay_doi = so_sanh_gia(truoc, gia_moi)
    if thay_doi:
        gui("[GIÁ NHẬP]\n" + "\n".join("- " + cau for _, cau in thay_doi))
    # Thay đổi nhỏ giữ mốc cũ, để tăng 3% ba lần liên tiếp vẫn bị phát hiện
    moc = {ma: truoc.get(ma, g) for ma, g in gia_moi.items()}
    for ma, _ in thay_doi:
        if ma in gia_moi:
            moc[ma] = gia_moi[ma]
    so.nho("gia_nhap", moc)
    return len(thay_doi)
