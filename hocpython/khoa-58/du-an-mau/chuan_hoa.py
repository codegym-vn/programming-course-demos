"""Chuẩn hoá giá, lương, URL và tạo mã định danh. Chỉ dùng thư viện chuẩn."""
import hashlib
import re
from urllib.parse import parse_qsl, urlencode, urljoin, urlsplit, urlunsplit

DON_VI = {"tỷ": 1_000_000_000, "triệu": 1_000_000, "tr": 1_000_000,
          "nghìn": 1_000, "ngàn": 1_000, "k": 1_000}
MAU_SO = re.compile(r"(\d+(?:[.,]\d+)*)\s*(tỷ|triệu|tr|nghìn|ngàn|k)?(?!\w)", re.IGNORECASE)
BO_THAM_SO = {"fbclid", "gclid", "ref"}


def doi_so(so, don_vi=None):
    """'12.490.000' -> 12490000; ('3,5', 'triệu') -> 3500000."""
    if don_vi and not re.fullmatch(r"\d{1,3}([.,]\d{3})+", so):
        return round(float(so.replace(",", ".")) * DON_VI[don_vi.lower()])
    gia_tri = int(re.sub(r"[.,]", "", so))
    return gia_tri * DON_VI[don_vi.lower()] if don_vi else gia_tri


def chuan_hoa_gia(chuoi):
    """Trả về số đồng, hoặc None khi không có giá (ví dụ 'Liên hệ')."""
    khop = MAU_SO.search(re.sub(r"(?i)(vnđ|vnd|₫|đ)", " ", chuoi or ""))
    return doi_so(khop[1], khop[2]) if khop else None


def chuan_hoa_luong(chuoi):
    """Trả về (thấp, cao); đầu nào không biết thì là None."""
    chu = " ".join((chuoi or "").lower().split())
    cac_so = MAU_SO.findall(chu)
    if not cac_so:
        return None, None
    # "25–40 triệu": số đầu dùng chung đơn vị với số cuối
    don_vi_cuoi = cac_so[-1][1]
    gia_tri = [doi_so(so, don_vi or don_vi_cuoi) for so, don_vi in cac_so]
    if len(gia_tri) >= 2:
        return min(gia_tri[:2]), max(gia_tri[:2])
    if chu.startswith(("tới", "đến", "lên đến")):
        return None, gia_tri[0]
    if chu.startswith(("từ", "trên")):
        return gia_tri[0], None
    return gia_tri[0], gia_tri[0]


def chuan_hoa_url(link, goc):
    """Ghép link tương đối, bỏ tham số theo dõi và phần sau dấu #."""
    p = urlsplit(urljoin(goc.rstrip("/") + "/", link))
    giu = [(k, v) for k, v in parse_qsl(p.query)
           if not k.startswith("utm_") and k not in BO_THAM_SO]
    return urlunsplit((p.scheme, p.netloc.lower(), p.path, urlencode(sorted(giu)), ""))


def tao_dinh_danh(url):
    return hashlib.sha256(url.encode("utf-8")).hexdigest()[:12]
