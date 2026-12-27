"""Kiểm gói phát như một học viên: giải nén vào thư mục trống có dấu tiếng Việt rồi chạy mọi lệnh trong hướng dẫn.

    python nen/kiem_goi.py                        gói phat-hanh/khoa-<ma-khoa.txt>
    python nen/kiem_goi.py --goi THƯ_MỤC --in

Chạy bằng chính bản Python gọi nó. Có mặt loi-giai/ (máy người soạn) thì kiểm luôn gói không chứa lời giải
và không cũ hơn nen/. Chạy được trên Windows, macOS, Linux.
"""
import argparse
import hashlib
import os
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

NEN = Path(__file__).resolve().parent
GOC = NEN.parent
CHINH = {"chang-1": "chang_1.py", "chang-2": "chang_2.py", "do-an": "do_an.py"}
BAI = {"chang-1": "HUONG-DAN-CHANG-1.md", "chang-2": "HUONG-DAN-CHANG-2.md", "do-an": "HUONG-DAN-DO-AN.md"}
hong = []
in_ra = False


def bao(dat, ten, them=""):
    print("ĐẠT " if dat else "HỎNG", ten, "" if dat and len(them) > 130 else them)
    if not dat:
        hong.append(ten)


def chay(o, *lenh, ma_chu=None):
    """Chạy như học viên: không đặt PYTHONUTF8, bảng mã theo máy. ma_chu giả màn hình Windows cũ."""
    mt = {k: v for k, v in os.environ.items() if k not in ("PYTHONUTF8", "PYTHONIOENCODING")}
    if ma_chu:
        mt["PYTHONIOENCODING"] = ma_chu
    r = subprocess.run([sys.executable, "-B", *lenh], cwd=o, capture_output=True, env=mt, timeout=600)
    ra = (r.stdout + r.stderr).decode("utf-8", errors="replace").replace("\r\n", "\n")
    if in_ra:
        print("    " + ra.rstrip().replace("\n", "\n    "))
    return r.returncode, ra


def giai_nen(goi, bai, o):
    with zipfile.ZipFile(goi / f"khung-{bai}.zip") as z:
        z.extractall(o)
    return o / "cua-hang"


def kiem_sha(goi):
    khai = dict(reversed(d.split("  ")) for d in (goi / "SHA256.txt").read_text(encoding="utf-8").splitlines())
    that = {f.name: hashlib.sha256(f.read_bytes()).hexdigest() for f in goi.glob("*.zip")}
    bao(khai == that and len(that) == 3, "SHA256.txt khớp", f"{len(that)} tệp zip")


def kiem_khung(goi, t):
    for bai, de in BAI.items():
        o = giai_nen(goi, bai, t / f"riêng {bai}")
        ma, ra = chay(o, "kiem_tra_may.py")
        bao(ma == 0 and "Máy đã sẵn sàng." in ra, f"{bai}: kiem_tra_may.py", "" if ma == 0 else ra)
        chu = (o / de).read_text(encoding="utf-8")
        bao("{{" not in chu, f"{bai}: đề không còn chỗ trống")
        bao((o / "cong_cu.py").exists() == (bai == "chang-1"), f"{bai}: chỉ gói đầu có cong_cu.py")
        ma, ra = chay(o, "ghep.py")
        ma2, ra2 = chay(o, CHINH[bai])
        if bai == "chang-1":
            bao(ma == 0 and ra.count("CHƯA") == 8, "chang-1: ghep.py kể đúng 8 hàm còn thiếu", ra)
            bao(ma2 == 1 and "còn thiếu 8 hàm" in ra2, "chang-1: lần đầu chạy báo hàm thiếu, không traceback", ra2)
        else:
            bao(ma == ma2 == 1 and "Chưa thấy cong_cu.py" in ra and "Chưa thấy cong_cu.py" in ra2, f"{bai}: thiếu cong_cu.py thì báo rõ", ra2)
        khoi = "\n".join(re.findall(r"```\n(.*?)```", chu, re.S))
        cac = sorted(set(re.findall(r"`python (\S+\.py[^`\n]*)`", chu)) | set(re.findall(r"^python (.+)$", khoi, re.M)))
        thieu = [x for x in cac if not (o / x.split()[0]).exists()]
        bao(cac and not thieu, f"{bai}: mọi lệnh trong đề đều có tệp", str(thieu or cac))

def kiem_noi_tiep(goi, t):
    """Giải nén lần lượt đè lên nhau, bài của học viên phải còn."""
    o = giai_nen(goi, "chang-1", t / "nối tiếp")
    cua_toi = ["cong_cu.py", "chang_1.py", "nhan-xet-1.md"]
    for x in cua_toi:
        (o / x).write_text("# bài của tôi\n", encoding="utf-8")
    giai_nen(goi, "chang-2", t / "nối tiếp")
    for x in ("chang_2.py", "nhan-xet-2.md"):
        (o / x).write_text("# bài của tôi\n", encoding="utf-8")
        cua_toi.append(x)
    giai_nen(goi, "do-an", t / "nối tiếp")
    con = all((o / x).read_text(encoding="utf-8") == "# bài của tôi\n" for x in cua_toi)
    bao(con, "giải nén gói sau đè lên thư mục cũ: bài đã viết còn nguyên")
    bao(all((o / x).exists() for x in BAI.values()), "ba tệp hướng dẫn không đè nhau")


# Hàm giả, đúng kiểu nhưng không phải lời giải, để thử khung mà không cần lời giải
GIA = '''
def theo_ngay(dong, bat_dau, so_ngay):
    return [5] * so_ngay
def theo_tuan(ls):
    return [35] * (len(ls) // 7)
def sua_het_hang(ban, het):
    return ban
def tuan_truoc(ls, h):
    return 35 * h
tb8 = cung_ki = tuan_truoc
def danh_gia_lui(cach, ls, h, tu, den):
    return [(35 * h, cach(ls, h))] * 3
def do_sai(cap):
    return 1.0, 0.5
def khoi_tet(ngay, tet_ds):
    return None
def he_so_tet(ls, i0):
    return {k: 1 for k in range(-4, 2)}
def du_bao_tet(nen, ngay_dau, h, tet_ds, hs):
    return nen * 7 * h
def du_bao_km(tuan_ds, tuan_km, co_km):
    return 35
def nen_hang_moi(mau, dau):
    return 40
def phan_vi(ds, p):
    return ds[0]
def dat_hang(muc, ton, dang_ve, thung):
    return 0
def mo_phong(nhu_cau, muc_ds, ton, giao, thung):
    return 0, [1] * len(nhu_cau)
def dat_mot_lan(nhu_cau_cu, von, gia, thanh_li):
    return 7
def tien_sai(dat, nhu_cau, von, gia, thanh_li):
    return 1000
def tin_hieu(cap):
    return [0.5] * len(cap)
'''
VIET = {
    "chang-1": {"ban_va_het": "    return [5] * SO_NGAY, [False] * SO_NGAY\n",
                "mot_mat_hang": "    d = {t: (1.0, 0.5) for t in CACH}\n    return 'tb8', d, d\n"},
    "chang-2": {"thu_cach": "    return 1000, 2000\n", "chon_cach": "    return 'moc_0'\n", "banh_mi": "    return [9] * 7\n"},
    "do-an": {"mot_mat_hang": "    return 'thử', 70, 5\n", "uoc_mua": "    return 9\n", "don_mut": "    return 10\n",
              "don_banh_mi": "    return [9] * 7\n", "doanh_thu": "    return 3e7, 2e7, 4e7\n"},
}


def lam_gia(goi, bai, t):
    """Thư mục học viên đã viết đủ bằng hàm giả."""
    o = giai_nen(goi, bai, t)
    (o / "cong_cu.py").write_text(GIA, encoding="utf-8")
    p = o / CHINH[bai]
    chu = p.read_text(encoding="utf-8")
    for ten, than in VIET[bai].items():
        chu = chu.replace(f'    raise NotImplementedError("{ten}")\n', than)
    p.write_text(chu, encoding="utf-8")
    return o


def kiem_bao_loi(goi, t):
    """Hàm học viên sai kiểu hay lỗi: thông báo phải nói được hàm nào, vì sao, không traceback."""
    o = lam_gia(goi, "chang-2", t / "báo lỗi")
    p = o / "cong_cu.py"

    def sua(ten, cu, moi, *can_co, tep=p, lenh="chang_2.py"):
        goc = tep.read_text(encoding="utf-8")
        assert goc.count(cu) == 1, (ten, goc.count(cu))
        tep.write_text(goc.replace(cu, moi), encoding="utf-8")
        ma, ra = chay(o, lenh)
        tep.write_text(goc, encoding="utf-8")
        bao(ma == 1 and all(x in ra for x in can_co) and "Traceback" not in ra, "báo lỗi: " + ten, ra if ma != 1 or "Traceback" in ra or not all(x in ra for x in can_co) else "")
    g = lam_gia(goi, "chang-1", t / "báo lỗi 1") / "chang_1.py"
    bao(chay(o, "chang_2.py")[0] == 0, "khung chạy trọn với hàm giả đúng kiểu")
    ghep = t / "thử.py"
    ghep.write_text("import sys\nsys.path.insert(0, sys.argv[1])\nimport ghep\neval(sys.argv[2], vars(ghep))\n", encoding="utf-8")

    def goi_ham(ten, cu, moi, lenh, *can_co):
        goc = p.read_text(encoding="utf-8")
        assert goc.count(cu) == 1, (ten, goc.count(cu))
        p.write_text(goc.replace(cu, moi), encoding="utf-8")
        ma, ra = chay(o, str(ghep), str(o), lenh)
        p.write_text(goc, encoding="utf-8")
        dat = ma == 1 and all(x in ra for x in can_co) and "Traceback" not in ra
        bao(dat, "báo lỗi: " + ten, "" if dat else ra)
    goi_ham("quên return", "    return 35 * h", "    x = 35 * h", "tuan_truoc([1] * 70, 2)", "Hàm tuan_truoc", "quên return")
    goi_ham("trả về chữ", "    return 35 * h", "    return str(h)", "tuan_truoc([1] * 70, 2)", "phải trả về một số", "chữ")
    goi_ham("sai độ dài", "    return [35] * (len(ls) // 7)", "    return [35]", "theo_tuan([1] * 70)", "dài 10", "dài 1")
    goi_ham("số lẻ khi cần số nguyên", "    return 0\n", "    return 2.5\n", "dat_hang(5, 0, 0, 6)", "số nguyên", "2.5")
    goi_ham("lỗi trong hàm", "    return ds[0]", "    return ds[99]", "phan_vi([1, 2], 90)", "Hàm phan_vi", "cong_cu.py, dòng", "IndexError")
    goi_ham("sai số tham số", "def phan_vi(ds, p):", "def phan_vi(ds):", "phan_vi([1, 2], 90)", "phan_vi(ds, p)")
    goi_ham("quên import timedelta", "    return ds[0]", "    return timedelta(1)", "phan_vi([1, 2], 90)", "from datetime import timedelta")
    goi_ham("gọi hàm chưa chép", "    return ds[0]\n", "    return tinh(1)\n", "phan_vi([1], 9)", "NameError")
    goi_ham("mo_phong trả một danh sách", "return 0, [1] * len(nhu_cau)", "return [1] * len(nhu_cau)", "mo_phong([1, 2, 3], [1, 2, 3], 0, 1, 1)", "(thieu, ton_ds)")
    goi_ham("hệ số thiếu khoá", "range(-4, 2)}", "range(-4, 1)}", "he_so_tet([1] * 200, 100)", "sáu khoá")
    sua("lỗi cú pháp", "def phan_vi(ds, p):", "def phan_vi(ds, p)", "cong_cu.py, dòng", "không hiểu dòng này")
    sua("chép cả phần viết sẵn", "def phan_vi(ds, p):", "# ----- Phần dưới đã viết sẵn, không cần sửa -----\ndef phan_vi(ds, p):", "chép cả phần")
    sua("cong_cu.py có lệnh hỏng ở ngoài hàm", "def phan_vi(ds, p):", "n = int(input())\ndef phan_vi(ds, p):", "bị lỗi ngay khi mở")
    c2 = o / "chang_2.py"
    sua("thu_cach trả một số", "    return 1000, 2000\n", "    return 3000\n", "thu_cach", "hai số", tep=c2)
    sua("chon_cach sai tên", "    return 'moc_0'\n", "    return 'mốc'\n", "chon_cach", "một trong các tên", tep=c2)
    sua("banh_mi thiếu ngày", "    return [9] * 7\n", "    return [9]\n", "banh_mi", "dài 7", tep=c2)
    sua("chưa viết hàm", "    return [9] * 7\n", '    raise NotImplementedError("banh_mi")\n', "Bạn chưa viết hàm banh_mi trong chang_2.py", tep=c2)
    sua("lỗi trong chang_2.py", "    return 1000, 2000\n", "    return HANG_HOA[ma]['gia'], 0\n", "chang_2.py, dòng", "KeyError", tep=c2)
    o = g.parent
    sua("ban_va_het sai độ dài", "    return [5] * SO_NGAY,", "    return [5] * 9,", "dài 1092", tep=g, lenh="chang_1.py")
    sua("mot_mat_hang thiếu điểm", "    return 'tb8', d, d\n", "    return 'tb8', d\n", "mot_mat_hang", tep=g, lenh="chang_1.py")
    (o / "du_lieu/ban_hang.csv").write_text("ngay;ma;ban;ton_cuoi\n01/01/2024;MI;3;4\n", encoding="utf-8")
    ma, ra = chay(o, "chang_1.py")
    bao(ma == 1 and "không còn như bản phát" in ra and "Traceback" not in ra, "báo lỗi: Excel đã lưu lại tệp dữ liệu", "" if ma == 1 else ra)


def kiem_dong_goi(goi, t):
    for bai in BAI:
        o = lam_gia(goi, bai, t / f"đóng gói {bai}")
        if bai == "do-an":
            ma, ra = chay(o, "dong_goi.py", bai)
            bao(ma == 1 and "chưa chốt đơn" in ra, "đồ án: chưa chốt thì không đóng gói")
            ma, ra = chay(o, "do_an.py", "theo-doi")
            bao(ma == 1 and "chưa chốt đơn" in ra, "đồ án: chưa chốt thì không theo dõi")
            bao(chay(o, "do_an.py", "chot")[0] == 0, "đồ án: chốt đơn")
            ma, ra = chay(o, "do_an.py", "chot")
            bao(ma == 1 and "Đơn đã chốt rồi" in ra, "đồ án: không chốt đè")
        for x in ("nhan-xet-1.md", "nhan-xet-2.md", "huong-dan-cua-hang.md"):
            if (o / x).exists():
                (o / x).write_text("# Nhận xét\n\nĐã viết.\n", encoding="utf-8")
        for ma_chu in ("cp1252", "cp1258", None):
            ma, ra = chay(o, "dong_goi.py", bai, ma_chu=ma_chu)
            bao(ma == 0 and "Không có cảnh báo" in ra, f"{bai}: đóng gói trọn, bảng mã {ma_chu or 'của máy'}", "" if ma == 0 else ra)
        chu = "".join(p.read_text(encoding="utf-8") for p in sorted(o.glob("ket-qua*.md")))
        bao("Nước suối" in chu and "giống bản phát" in chu and "Mã thoát: 0" in chu, f"{bai}: ket-qua.md có kết quả, tiếng Việt đúng")
        nha = [x for x in (str(Path.home()), str(o), str(Path.home()).replace("\\", "/")) if x in chu]
        bao(not nha, f"{bai}: ket-qua.md đã che đường dẫn thư mục nhà")
    # o đang là đồ án: đổi đơn sau khi chốt
    p = o / "do_an.py"
    p.write_text(p.read_text(encoding="utf-8").replace("return 10\n", "return 370\n"), encoding="utf-8")
    ma, ra = chay(o, "dong_goi.py")
    bao("khác đơn đã chốt" in ra and "KHÁC ở MUT" in (o / "ket-qua.md").read_text(encoding="utf-8"), "đồ án: đổi đơn sau khi chốt thì ket-qua.md ghi lại")
    # Bài quá lớn, nhiều tệp thừa, dữ liệu lạ, dữ liệu gốc bị sửa
    for d in (".venv", "venv", "__pycache__", "du_lieu/that", "ket_qua"):
        (o / d).mkdir(exist_ok=True)
        (o / d / "bo.py").write_text("khong_duoc_vao = 1", encoding="utf-8")
    for x in ("that.xlsx", "that.csv", "anh.png", ".env", "ghi-chu.txt"):
        (o / x).write_text("khong_duoc_vao", encoding="utf-8")
    for i in range(35):
        (o / f"t{i}.py").write_text("x = 1\n", encoding="utf-8")
    (o / "dai.py").write_text("# dài\n" * 9000, encoding="utf-8")
    with open(o / "du_lieu/khuyen_mai.csv", "ab") as f:
        f.write(b"\n")
    ma, ra = chay(o, "dong_goi.py")
    with zipfile.ZipFile(o / "bai-nop.zip") as z:
        ten = z.namelist()
        ruot = "".join(z.read(n).decode() for n in ten)
        kq = [len(z.read(n).decode()) for n in ten if n.startswith("ket-qua")]
    bao(all(x in ra for x in ("chỉ đọc 30", "đọc 12000", "đọc 60000", "tệp lạ", "khác bản phát")),
        "dong_goi.py cảnh báo: quá 30 tệp, tệp dài, tổng dài, dữ liệu lạ, dữ liệu gốc bị sửa", ra)
    bao("khong_duoc_vao" not in ruot, "dong_goi.py bỏ môi trường ảo, dữ liệu, Excel, CSV, tệp ẩn")
    bao(max(kq) <= 12000, "mỗi phần ket-qua không quá 12.000 kí tự", str(kq))
    bao(not {"dong_goi.py", "ghep.py", "doc_du_lieu.py", "HUONG-DAN-DO-AN.md"} & set(ten), "không nén tệp phát sẵn")


def kiem_dang_mo(goi, t):
    """Tệp kết quả đang mở. Windows: mở độc quyền như Excel. Máy khác: đặt chỉ đọc cho gần giống."""
    o = lam_gia(goi, "chang-1", t / "đang mở")
    ma, ra = chay(o, "chang_1.py")
    tep = o / "ket_qua/bang-diem.csv"
    bao(ma == 0 and tep.exists(), "ghi CSV trong thư mục có dấu", "" if ma == 0 else ra)
    if os.name == "nt":
        ps = subprocess.Popen(["powershell", "-NoProfile", "-Command",
                               "$f=[IO.File]::Open($env:TEP,'Open','ReadWrite','None'); 'mo'; [void][Console]::In.ReadLine(); $f.Close()"],
                              stdin=subprocess.PIPE, stdout=subprocess.PIPE, env=os.environ | {"TEP": str(tep)})
        ps.stdout.readline()
        ma, ra = chay(o, "chang_1.py")
        ps.communicate(b"\n", timeout=30)
    else:
        tep.chmod(0o444)
        ma, ra = chay(o, "chang_1.py")
        tep.chmod(0o644)
    bao(ma == 1 and "đang mở trong Excel" in ra and "Traceback" not in ra,
        "tệp kết quả đang mở: báo dễ hiểu" + ("" if os.name == "nt" else " (mô phỏng bằng tệp chỉ đọc, chưa phải Windows)"), ra if ma != 1 else "")
    ma, _ = chay(o, "chang_1.py")
    bao(ma == 0, "đóng tệp rồi chạy lại được")


def kiem_lo(goi):
    """Chỉ trên máy người soạn: gói không chứa lời giải, không có đường dẫn hay email cá nhân."""
    def dong(chu):
        return {d.strip() for d in chu.splitlines() if len(d.strip()) >= 25 and "import" not in d}
    phat, ten = dong((goi / "README.md").read_text(encoding="utf-8")), []
    khung = set()
    for z in goi.glob("*.zip"):
        with zipfile.ZipFile(z) as f:
            for n in f.namelist():
                ten.append(n)
                if n.endswith((".xlsx", ".xml", ".csv")):
                    continue
                chu = f.read(n).decode("utf-8-sig")
                phat |= dong(chu)
                if re.search(rf"/Users/|{re.escape(Path.home().name)}|[\w.]+@[\w.]+\.\w+", chu):
                    bao(False, f"{n} có đường dẫn hoặc email cá nhân")
    khung |= {d for p in (NEN / "khung").rglob("*.py") for d in dong(p.read_text(encoding="utf-8"))}
    giai = [*NEN.glob("bai-code/*/loi_giai.py"), *NEN.glob("tim-loi/*/bang.md"), *GOC.glob("loi-giai/*/tot/*.py")]
    # Tính trên dòng do lời giải viết thêm: phần in sẵn của khung vốn đã phát
    nhieu = (0, "")
    for g in giai:
        rieng = dong(g.read_text(encoding="utf-8")) - khung
        lo = rieng & phat
        nhieu = max(nhieu, (len(lo), f"{g.relative_to(GOC)}: {sorted(lo)[:2]}"))
    bao(nhieu[0] == 0, f"không dòng nào của {len(giai)} tệp lời giải nằm trong gói", str(nhieu if nhieu[0] else ""))
    cam = [n for n in ten if re.search(r"loi.?giai|dap.an|sinh_du_lieu|bang\.md|nhu_cau_that|bi-mat", n)]
    bao(not cam, "không có tên tệp lời giải, đáp án trong gói", str(cam or ""))
    sys.path.insert(0, str(NEN))
    from dung_goi import dung, ma_khoa
    with tempfile.TemporaryDirectory() as t:
        dung(Path(t), ma_khoa())

        # So nội dung, không so byte của .zip: zlib của Windows nén ra khác
        def ruot(z):
            with zipfile.ZipFile(z) as f:
                return {n: f.read(n) for n in f.namelist()}
        khac = [f.name for f in Path(t).glob("*.zip") if ruot(f) != ruot(goi / f.name)]
        khac += [] if (Path(t) / "README.md").read_bytes() == (goi / "README.md").read_bytes() else ["README.md"]
        bao(not khac, "dựng lại từ nen/ ra đúng nội dung gói", str(khac or ""))


def main():
    global in_ra
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser()
    p.add_argument("--goi", type=Path)
    p.add_argument("--in", dest="in_ra", action="store_true")
    a = p.parse_args()
    in_ra = a.in_ra
    goi = a.goi or GOC / f"phat-hanh/khoa-{(NEN / 'ma-khoa.txt').read_text(encoding='utf-8').strip()}"
    print("Python", sys.version.split()[0], sys.platform, "|", goi.name)
    kiem_sha(goi)
    if (GOC / "loi-giai").exists():
        kiem_lo(goi)
    with tempfile.TemporaryDirectory(prefix="Dự báo tháng mười hai ", ignore_cleanup_errors=True) as t:
        t = Path(t).resolve()
        kiem_khung(goi, t)
        kiem_noi_tiep(goi, t)
        kiem_bao_loi(goi, t)
        kiem_dong_goi(goi, t)
        kiem_dang_mo(goi, t)
    print(f"{len(hong)} chỗ hỏng" if hong else "TẤT CẢ ĐẠT")
    return 1 if hong else 0


if __name__ == "__main__":
    sys.exit(main())
