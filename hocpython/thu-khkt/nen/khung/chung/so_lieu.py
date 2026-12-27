"""Phần dùng chung của khung: đọc bảng số đo và tính lại các số. Em không cần sửa tệp này.

Bảng số đo là tệp .csv trong thư mục so-do, mỗi dòng là MỘT lần đo:
    ma          mã của câu hỏi, chậu cây, mẫu vật, người tham gia (KHÔNG ghi tên thật)
    ngay        ngày đo, dạng 2027-07-15
    nhom        tên cách làm hoặc tên nhóm, ví dụ cũ, mới
    ket_qua     số đo được. Đúng thì ghi 1, sai thì ghi 0
    dieu_kien   điều kiện đo, để trống cũng được
    nguoi       mã người đo
    loai        đo thật hoặc giả lập
    ghi_chu     số lạ, đo hỏng thì ghi lí do ở đây, KHÔNG xoá dòng
"""
import csv
import io
import math
import random
import unicodedata
from datetime import date
from pathlib import Path

GOC = Path(__file__).resolve().parent
SO_DO = GOC / "so-do"
COT = ["ma", "ngay", "nhom", "ket_qua", "dieu_kien", "nguoi", "loai", "ghi_chu"]
LOAI = ("đo thật", "giả lập")


def nfc(s):
    """Một chữ có dấu có thể lưu bằng hai cách; đưa về một cách để so được."""
    return unicodedata.normalize("NFC", s)


def gon(s):
    return " ".join(nfc(str(s)).lower().split())


def doc_chu(tep, canh_bao=None):
    """Đọc tệp chữ: UTF-8 trước, rồi tới các kiểu mà Excel, Notepad cũ hay dùng."""
    b = Path(tep).read_bytes()
    if b[:2] in (b"\xff\xfe", b"\xfe\xff"):
        return nfc(b.decode("utf-16", errors="replace"))
    try:
        return nfc(b.decode("utf-8-sig"))
    except UnicodeDecodeError:
        if canh_bao is not None:
            canh_bao.append(f"{nfc(Path(tep).name)} không phải UTF-8, chữ có thể sai dấu. "
                            "Mở bằng VS Code, chọn Save with Encoding, UTF-8")
        return nfc(b.decode("cp1258", errors="replace"))


def doc_bang(tep, canh_bao=None):
    """Đọc .csv thành danh sách từ điển. Dấu phẩy hay dấu chấm phẩy đều được."""
    chu = doc_chu(tep, canh_bao)
    dau = chu.split("\n")[0]
    tach = ";" if dau.count(";") > dau.count(",") else ","
    dong = [d for d in csv.reader(io.StringIO(chu, newline=""), delimiter=tach) if any(o.strip() for o in d)]
    if not dong:
        return []
    ten = [gon(o) for o in dong[0]]
    ra = []
    for so, d in enumerate(dong[1:], 2):
        if len(d) > len(ten) and canh_bao is not None:
            canh_bao.append(f"{nfc(Path(tep).name)}, dòng {so} thừa ô. Ô nào có dấu phẩy thì đặt trong ngoặc kép")
        ra.append(dict(zip(ten, [o.strip() for o in d] + [""] * len(ten))))
    return ra


def ghi_bang(tep, dong, cot=COT):
    Path(tep).parent.mkdir(parents=True, exist_ok=True)
    with open(tep, "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, cot, extrasaction="ignore")
        w.writeheader()
        w.writerows(dong)


def doi_so(o):
    """'12,5' hay '12.5' thành 12.5. Không phải số thì trả None."""
    try:
        x = float(o.replace(" ", "").replace(",", "."))
        return x if math.isfinite(x) else None
    except ValueError:
        return None


def tim_tep(thu_muc, ten):
    """Tìm tệp theo tên, không để ý chữ hoa và cách lưu dấu (macOS có thể lưu dấu tách rời)."""
    if Path(thu_muc).is_dir():
        for p in sorted(Path(thu_muc).iterdir()):
            if gon(p.name) == gon(ten):
                return p
    return None


def cac_tep_so():
    if not SO_DO.is_dir():
        return []
    return [p for p in sorted(SO_DO.iterdir()) if p.suffix.lower() == ".csv" and not p.name.startswith((".", "~$"))]


def soi_bang(tep, canh_bao):
    """Đọc một bảng số đo, nêu chỗ cần xem lại. Không sửa, không bỏ dòng nào trong tệp."""
    ten = nfc(tep.name)
    dong = doc_bang(tep, canh_bao)
    if not dong:
        return []
    thieu = [c for c in ("ma", "ngay", "nhom", "ket_qua", "loai") if c not in dong[0]]
    if thieu:
        canh_bao.append(f"{ten} thiếu cột: {', '.join(thieu)}")
        return []
    ra, trong, ngay_la, loai_la, da_co, lap = [], [], [], [], set(), []
    for so, d in enumerate(dong, 2):
        d = {c: d.get(c, "") for c in COT} | {"so": doi_so(d["ket_qua"]), "tep": ten}
        if d["so"] is None:
            trong.append(so)
        try:
            date.fromisoformat(d["ngay"])
        except ValueError:
            ngay_la.append(so)
        if gon(d["loai"]) not in LOAI:
            loai_la.append(so)
        khoa = tuple(gon(d[c]) for c in ("ma", "ngay", "nhom", "dieu_kien"))
        if d["so"] is not None:      # dòng đã xoá trống vì gõ nhầm thì không tính là trùng
            if khoa in da_co:
                lap.append(so)
            da_co.add(khoa)
        ra.append(d)
    for ds, chu in ((trong, "ket_qua trống hoặc không phải số, không được tính"),
                    (ngay_la, "ngay không có dạng 2027-07-15"),
                    (loai_la, "loai phải là: đo thật, hoặc giả lập"),
                    (lap, "trùng mã, ngày, nhóm, điều kiện với dòng trước")):
        if ds:
            canh_bao.append(f"{ten}: {len(ds)} dòng {chu} (dòng {', '.join(map(str, ds[:5]))}{' ...' if len(ds) > 5 else ''})")
    return ra


def loc(dong, nhom=None, dieu_kien=None):
    return [d for d in dong if (not nhom or gon(d["nhom"]) == gon(nhom))
            and (not dieu_kien or gon(d["dieu_kien"]) == gon(dieu_kien))]


def ghep_cap(dong, moi, cu, dieu_kien=None):
    """Hai danh sách số đo của cùng những mã. Trả thêm số mã chỉ có ở một bên và số mã có hơn một lần đo."""
    bang, lan = {}, 0
    for ten in (moi, cu):
        bang[ten] = {}
        for d in loc(dong, ten, dieu_kien):
            if d["so"] is not None:
                lan += gon(d["ma"]) in bang[ten]
                bang[ten][gon(d["ma"])] = d["so"]
    chung = sorted(set(bang[moi]) & set(bang[cu]))
    le = len(set(bang[moi]) ^ set(bang[cu]))
    return [bang[moi][m] for m in chung], [bang[cu][m] for m in chung], le, lan


# ----- Các phép tính chạy sẵn. Hàm em tự viết nằm ở cong_cu.py -----
def so_cap(dung_cu, dung_moi):
    """Số mã mà cách mới hơn, số mã mà cách cũ hơn. Với 1 và 0 thì là: chỉ mới đúng, chỉ cũ đúng."""
    return sum(m > c for c, m in zip(dung_cu, dung_moi)), sum(c > m for c, m in zip(dung_cu, dung_moi))


def p_dong_xu(thang, thua):
    n, it = thang + thua, min(thang, thua)
    return min(1.0, 2 * sum(math.comb(n, i) for i in range(it + 1)) / 2 ** n) if n else 1.0


def p_hoan_vi(a, b, lan=2000, hat_giong=2027):
    may, gop, dem = random.Random(hat_giong), list(a) + list(b), 0
    that = abs(sum(a) / len(a) - sum(b) / len(b))
    for _ in range(lan):
        may.shuffle(gop)
        x, y = gop[:len(a)], gop[len(a):]
        dem += abs(sum(x) / len(x) - sum(y) / len(y)) >= that - 1e-9
    return (dem + 1) / (lan + 1)


def viet_so(x, le=3):
    """Số viết kiểu Việt Nam: dấu phẩy thập phân."""
    return (f"{x:.{le}f}".rstrip("0").rstrip(".") if le else f"{x:.0f}").replace(".", ",") or "0"


def viet_p(p):
    return "nhỏ hơn 0,0001" if p < 0.0001 else f"{p:.4f}".replace(".", ",")


def tom_tat(dong):
    """Mỗi tệp, nhóm, điều kiện, loại một dòng: đếm, tổng, trung bình."""
    gom = {}
    for d in dong:
        gom.setdefault((d["tep"], d["nhom"], d["dieu_kien"], d["loai"]), []).append(d["so"])
    ra = []
    for (tep, nhom, dk, loai), so in sorted(gom.items()):
        co = [x for x in so if x is not None]
        dung = f"{sum(co):.0f}/{len(co)}" if co and set(co) <= {0, 1} else "không phải 0, 1"
        ra.append([tep, nhom, dk or "(trống)", loai, len(so), len(so) - len(co), dung,
                   viet_so(sum(co) / len(co)) if co else ""])
    return ["tệp", "nhóm", "điều kiện", "loại", "số dòng", "ô không tính", "số 1 / số dòng tính", "trung bình"], ra


def bang_md(cot, dong):
    sach = lambda o: " ".join(str(o).split()).replace("|", "/")
    return "\n".join(["| " + " | ".join(cot) + " |", "|" + "---|" * len(cot),
                      *("| " + " | ".join(map(sach, d)) + " |" for d in dong)])
