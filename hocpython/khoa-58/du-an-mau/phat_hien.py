"""So sánh hai lượt và chọn thay đổi đáng báo."""
TI_LE_TOI_THIEU = 0.5  # lượt mới ít hơn 50% lượt trước thì coi là đáng ngờ


def phan_tram_giam(cu, moi):
    if not cu or moi is None:
        return None
    return round((cu - moi) / cu * 100, 1)


def danh_gia_luot(so_moi, so_truoc, loi=None):
    if loi or so_moi == 0:
        return "hong"
    if so_truoc and so_moi < so_truoc * TI_LE_TOI_THIEU:
        return "nghi_ngo"
    return "tot"


def so_sanh(cu, moi, loai):
    """cu, moi: {định danh: bản ghi}. Trả về danh sách thay đổi."""
    ra = []

    def them(kieu, bg, **khac):
        ra.append({"kieu": kieu, "ma": bg["ma"], "ten": bg["ten"], "url": bg["url"], **khac})

    for k in moi:
        m = moi[k]
        if k not in cu:
            them("moi", m, gia_goc=m["gia_goc"], tinh_trang=m["tinh_trang"], gia_tri=m["gia_goc"])
            continue
        c = cu[k]
        if loai == "gia" and c["gia"] != m["gia"]:
            giam = phan_tram_giam(c["gia"], m["gia"])
            kieu = "co_gia" if c["gia"] is None else "mat_gia" if m["gia"] is None \
                else "giam_gia" if giam > 0 else "tang_gia"
            them(kieu, m, cu=c["gia"], gia=m["gia"], phan_tram=giam, gia_tri=m["gia"])
        if loai == "gia" and c["tinh_trang"] != m["tinh_trang"]:
            kieu = "hang_ve" if m["tinh_trang"] == "Còn hàng" else "doi_tinh_trang"
            them(kieu, m, cu=c["tinh_trang"], tinh_trang=m["tinh_trang"], gia_tri=m["tinh_trang"])
    for k in cu:
        if k not in moi:
            them("bien_mat", cu[k], gia_tri="")
    return ra


def chon_canh_bao(thay_doi, nguong, ngay):
    """Giữ thay đổi đáng báo và gắn khoá chống gửi trùng."""
    ra = []
    for td in thay_doi:
        dang_bao = td["kieu"] in ("moi", "hang_ve") or (
            td["kieu"] == "giam_gia" and td["phan_tram"] >= nguong)
        if dang_bao:
            ra.append({**td, "khoa": f"{td['kieu']}|{td['ma']}|{td['gia_tri']}|{ngay}"})
    return ra
