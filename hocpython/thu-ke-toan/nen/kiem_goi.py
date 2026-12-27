"""Kiểm gói phát như một học viên: giải nén vào thư mục trống có dấu tiếng Việt rồi chạy mọi lệnh trong hướng dẫn.

    <python có openpyxl> nen/kiem_goi.py                        gói phat-hanh/khoa-<ma-khoa.txt>
    <python có openpyxl> nen/kiem_goi.py --goi THƯ_MỤC --in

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
BAI = {"chang-1": "HUONG-DAN-CHANG-1.md", "chang-2": "HUONG-DAN-CHANG-2.md", "do-an": "HUONG-DAN-DO-AN.md"}
hong = []
in_ra = False


def bao(dat, ten, them=""):
    print("ĐẠT " if dat else "HỎNG", ten, them)
    if not dat:
        hong.append(ten)


def chay(o, *lenh, co=()):
    """Chạy như học viên: không đặt PYTHONUTF8, bảng mã theo máy."""
    mt = {k: v for k, v in os.environ.items() if k not in ("PYTHONUTF8", "PYTHONIOENCODING")}
    r = subprocess.run([sys.executable, *co, *lenh], cwd=o, capture_output=True, env=mt, timeout=600)
    ra = (r.stdout + r.stderr).decode("utf-8", errors="replace").replace("\r\n", "\n")
    if in_ra:
        print("    " + ra.rstrip().replace("\n", "\n    "))
    return r.returncode, ra


def giai_nen(goi, bai, o):
    with zipfile.ZipFile(goi / f"khung-{bai}.zip") as z:
        z.extractall(o)
    return o / "khoa-so"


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
        bao("chang-1" == bai or not (o / "tien.py").exists(), f"{bai}: không chứa tệp học viên đã sửa")
        khoi = "\n".join(re.findall(r"```\n(.*?)```", chu, re.S))
        cac = sorted(set(re.findall(r"`python (\S+\.py[^`\n]*)`", chu)) | set(re.findall(r"^python (.+)$", khoi, re.M)))
        thieu = [x for x in cac if not (o / x.split()[0]).exists()]
        bao(cac and not thieu, f"{bai}: mọi lệnh trong đề đều có tệp", str(thieu or cac))
    ma, ra = chay(t / "riêng chang-1/khoa-so", "kiem_tra_may.py", co=("-S",))
    bao(ma == 1 and "pip install openpyxl" in ra, "kiem_tra_may.py nói cách cài khi thiếu openpyxl")
    ma, ra = chay(t / "riêng chang-1/khoa-so", "bang_ke.py")
    bao(ma == 1 and ra.strip() == "Bạn chưa viết hàm lam_bang_ke trong bang_ke.py", "khung chặng 1 báo chưa viết, không traceback", ra if ma != 1 else "")


def kiem_noi_tiep(goi, t):
    """Giải nén lần lượt đè lên nhau, bài của học viên phải còn."""
    o = giai_nen(goi, "chang-1", t / "nối tiếp")
    (o / "tien.py").write_text("# bài của tôi\n", encoding="utf-8")
    giai_nen(goi, "chang-2", t / "nối tiếp")
    (o / "do_so.py").write_text("# bài của tôi\n", encoding="utf-8")
    giai_nen(goi, "do-an", t / "nối tiếp")
    con = all((o / x).read_text(encoding="utf-8") == "# bài của tôi\n" for x in ("tien.py", "do_so.py"))
    bao(con, "giải nén gói sau đè lên thư mục cũ: bài đã viết còn nguyên")
    bao(all((o / x).exists() for x in BAI.values()), "ba tệp hướng dẫn không đè nhau")


GIA = '''"""Bài giả để thử đóng gói."""
import sys
from pathlib import Path
from openpyxl import load_workbook
from dung_chung import GOC
ky = sys.argv[1]
print("Tổng cộng tiếng Việt", Path.home() / "x", GOC)
print(("dòng dài " * 22 + "\\n") * 300)
noi = GOC / "ket_qua" / ky
noi.mkdir(parents=True, exist_ok=True)
w = load_workbook(GOC / "mau" / "bang_ke_mau.xlsx")
for i in range(5, 300):
    w["TrongKi"].cell(i, 4, "0031001371")
    w["TrongKi"].cell(i, 5, "Công ty Giấy Lá Sen " * 5)
try:
    w.save(noi / "bang_ke.xlsx")
except PermissionError:
    sys.exit("đang mở trong Excel")
(noi / "a.csv").write_text("cột;số\\nmột;1\\n", encoding="utf-8")
'''


def kiem_dong_goi(goi, t):
    o = giai_nen(goi, "chang-1", t / "đóng gói")
    (o / "bang_ke.py").write_text(GIA, encoding="utf-8")
    ma, ra = chay(o, "dong_goi.py", "chang-1")
    chu = "".join(p.read_text(encoding="utf-8") for p in sorted(o.glob("ket-qua*.md")))
    bao(ma == 0 and "Không có cảnh báo" in ra, "dong_goi.py chạy trọn", "" if ma == 0 else ra)
    bao("Tổng cộng tiếng Việt" in chu and "0031001371" in chu and "một | 1" in chu and "=SUM(F5:F1000)" in chu,
        "ket-qua.md có chữ in ra, nội dung .xlsx và .csv, tiếng Việt đúng")
    nha = [x for x in (str(Path.home()), str(o), str(Path.home()).replace("\\", "/")) if x in chu]
    bao(not nha, "ket-qua.md đã che đường dẫn thư mục nhà")
    # Bài quá lớn, nhiều tệp thừa, dữ liệu lạ, sổ gốc bị sửa
    for d in (".venv", "venv", "__pycache__", "du_lieu/khach-that", "ket_qua"):
        (o / d).mkdir(exist_ok=True)
        (o / d / "bo.py").write_text("khong_duoc_vao = 1", encoding="utf-8")
    for x in ("that.xlsx", "that.csv", "anh.png", ".env", "ghi-chu.txt"):
        (o / x).write_text("khong_duoc_vao", encoding="utf-8")
    for i in range(35):
        (o / f"t{i}.py").write_text("x = 1\n", encoding="utf-8")
    (o / "dai.py").write_text("# dài\n" * 9000, encoding="utf-8")
    xml = o / "du_lieu/2026-12/hoa_don/hd-02.xml"
    xml.write_bytes(xml.read_bytes() + b"\n")
    ma, ra = chay(o, "dong_goi.py")
    with zipfile.ZipFile(o / "bai-nop.zip") as z:
        ten = z.namelist()
        ruot = "".join(z.read(n).decode() for n in ten)
        kq = [len(z.read(n).decode()) for n in ten if n.startswith("ket-qua")]
    bao(all(x in ra for x in ("chỉ đọc 30", "đọc 12000", "đọc 60000", "tệp lạ", "khác bản phát")),
        "dong_goi.py cảnh báo: quá 30 tệp, tệp dài, tổng dài, dữ liệu lạ, dữ liệu gốc bị sửa")
    bao("khong_duoc_vao" not in ruot and "khach-that" not in ruot, "dong_goi.py bỏ môi trường ảo, dữ liệu, Excel, CSV, tệp ẩn")
    bao(len(kq) > 1 and max(kq) <= 12000, "tách ket-qua dài, mỗi phần không quá 12.000 kí tự", str(kq))
    bao("dong_goi.py" not in ten and "dung_chung.py" not in ten and "HUONG-DAN-CHANG-1.md" not in ten, "không nén tệp phát sẵn")


def kiem_dang_mo(goi, t):
    """Tệp Excel đang mở. Windows: mở độc quyền như Excel. Máy khác: đặt chỉ đọc cho gần giống."""
    o = giai_nen(goi, "chang-1", t / "đang mở")
    p = o / "bang_ke.py"
    s = p.read_text(encoding="utf-8")
    s = s.replace('    raise NotImplementedError("lam_bang_ke trong bang_ke.py")\n', "    return kq\n")
    s = s.replace('    raise NotImplementedError("ghi_excel trong bang_ke.py")\n',
                  '    load_workbook(GOC / "mau" / "bang_ke_mau.xlsx").save(noi_ghi)\n')
    p.write_text(s, encoding="utf-8")
    ma, ra = chay(o, "bang_ke.py")
    tep = o / "ket_qua/2026-12/bang_ke.xlsx"
    bao(ma == 0 and tep.exists(), "ghi Excel trong thư mục có dấu", "" if ma == 0 else ra)
    if os.name == "nt":
        ps = subprocess.Popen(["powershell", "-NoProfile", "-Command",
                               "$f=[IO.File]::Open($env:TEP,'Open','ReadWrite','None'); 'mo'; [void][Console]::In.ReadLine(); $f.Close()"],
                              stdin=subprocess.PIPE, stdout=subprocess.PIPE, env=os.environ | {"TEP": str(tep)})
        ps.stdout.readline()
        ma, ra = chay(o, "bang_ke.py")
        ps.communicate(b"\n", timeout=30)
    else:
        tep.chmod(0o444)
        ma, ra = chay(o, "bang_ke.py")
        tep.chmod(0o644)
    bao(ma == 1 and "đang mở trong Excel" in ra and "Traceback" not in ra,
        "tệp Excel đang mở: báo dễ hiểu" + ("" if os.name == "nt" else " (mô phỏng bằng tệp chỉ đọc, chưa phải Windows)"), ra if ma != 1 else "")
    ma, _ = chay(o, "bang_ke.py")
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
    cam = [n for n in ten if re.search(r"loi.?giai|dap.an|sinh_du_lieu|bang\.md|dung_mau", n)]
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
    with tempfile.TemporaryDirectory(prefix="Kế toán tháng mười hai ", ignore_cleanup_errors=True) as t:
        t = Path(t).resolve()
        kiem_khung(goi, t)
        kiem_noi_tiep(goi, t)
        kiem_dong_goi(goi, t)
        kiem_dang_mo(goi, t)
    print(f"{len(hong)} chỗ hỏng" if hong else "TẤT CẢ ĐẠT")
    return 1 if hong else 0


if __name__ == "__main__":
    sys.exit(main())
