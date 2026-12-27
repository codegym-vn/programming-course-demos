"""Thử khung phát trong thư mục tạm, như một học viên làm.   python nen/kiem_khung.py"""
import contextlib, csv, io, os, random, subprocess, sys, tempfile, unicodedata, zipfile
from pathlib import Path
from dung_goi import dung, NEN
NFD = lambda s: unicodedata.normalize("NFD", s)
hong = 0

def ca(ten, dung_, them=""):
    global hong
    hong += not dung_
    print("ĐẠT " if dung_ else "HỎNG", ten, "" if dung_ else "\n" + str(them))

def py(tm, *lenh, **mt):
    # -X utf8=0 và PYTHONIOENCODING: giả làm cửa sổ lệnh Windows không dùng UTF-8
    r = subprocess.run([sys.executable, "-B", "-X", "utf8=0", *lenh], cwd=tm, capture_output=True,
                       env=os.environ | {"PYTHONIOENCODING": "cp1252:strict", "LC_ALL": "C.UTF-8" if sys.platform == "linux" else "C"} | mt)
    return r.returncode, (r.stdout + r.stderr).decode("utf-8", "replace")

def bang(tep, dong, kieu="utf-8-sig", tach=","):
    o = io.StringIO(newline=""); w = csv.writer(o, delimiter=tach)
    w.writerow("ma ngay nhom ket_qua dieu_kien nguoi loai ghi_chu".split()); w.writerows(dong)
    tep.write_bytes(o.getvalue().encode(kieu, "replace"))

def viet(p, s, kieu="utf-8"): p.write_bytes(s.encode(kieu))

def main():
    sys.stdout.reconfigure(encoding="utf-8")
    with tempfile.TemporaryDirectory() as t:
        t = Path(t)
        with contextlib.redirect_stdout(io.StringIO()): dung(t / "goi")
        ten = [n for z in sorted((t / "goi").glob("*.zip")) for n in zipfile.ZipFile(z).namelist()]
        ca("ba gói là ba thư mục khác nhau, không trùng đường dẫn nào", len(ten) == len(set(ten)) and len({n.split("/")[0] for n in ten}) == 3)
        so = [0]
        def moi():
            so[0] += 1
            g = t / f"Dự án của em {so[0]}"      # đường dẫn có dấu cách và dấu tiếng Việt
            for z in (t / "goi").glob("*.zip"): zipfile.ZipFile(z).extractall(g)
            for p in g.rglob("*.md"):
                if p.name != "HUONG-DAN.md":
                    viet(p, "\n".join(d for d in p.read_text("utf-8").splitlines() if not d.startswith(">")) + "\n")
            return g / "du-an-chang-1", g / "du-an-chang-2", g / "du-an-do-an"

        c1, c2, c3 = moi()
        for c in (c1, c2, c3):
            ma, ra = py(c, "kiem_tra_may.py"); ca(f"kiem_tra_may.py ở {c.name}", ma == 0 and "sẵn sàng" in ra, ra)
        ma, ra = py(c1, "dong_goi.py"); ca("Chặng 1 đóng gói, cửa sổ lệnh không UTF-8, thư mục có dấu", ma == 0 and (c1 / "bai-nop.zip").exists(), ra)

        # chép bài cũ, không đè
        viet(c1 / "ke-hoach.md", "BÀI CHẶNG 1"); viet(c2 / "nhat-ki.md", "ĐÃ VIẾT Ở CHẶNG 2")
        ma, ra = py(c2, "chep_bai_cu.py")
        ca("chép bài cũ sang, tệp đã viết ở chặng mới được giữ", (c2 / "ke-hoach.md").read_text("utf-8") == "BÀI CHẶNG 1"
           and (c2 / "nhat-ki.md").read_text("utf-8") == "ĐÃ VIẾT Ở CHẶNG 2" and "GIỮ" in ra and (c1 / "nhat-ki.md").exists(), ra)
        viet(c2 / "ke-hoach.md", "SỬA Ở CHẶNG 2"); py(c2, "chep_bai_cu.py")
        ca("chép lần hai không đè bản đã sửa", (c2 / "ke-hoach.md").read_text("utf-8") == "SỬA Ở CHẶNG 2")

        # Extract All của Windows: thư mục trùng tên lồng nhau
        for ca_ten, noi_1, noi_2 in (("cả hai gói lồng hai lớp", "du-an-chang-1/du-an-chang-1", "du-an-chang-2/du-an-chang-2"),
                                     ("chỉ gói trước lồng", "du-an-chang-1/du-an-chang-1", "du-an-chang-2"), ("chỉ gói sau lồng", "du-an-chang-1", "du-an-chang-2/du-an-chang-2")):
            a1, a2, _ = moi(); g = t / f"Lồng {so[0]}"
            for a, noi in ((a1, noi_1), (a2, noi_2)): (g / noi).parent.mkdir(parents=True, exist_ok=True); a.rename(g / noi)
            viet(g / noi_1 / "ke-hoach.md", "BÀI CHẶNG 1"); ma, ra = py(g / noi_2, "chep_bai_cu.py")
            ca("chép bài cũ khi " + ca_ten, ma == 0 and (g / noi_2 / "ke-hoach.md").exists() and (g / noi_2 / "ke-hoach.md").read_text("utf-8") == "BÀI CHẶNG 1", ra)

        # lối đo bằng tay, hai nhóm, Excel kiểu Việt Nam: chấm phẩy, dấu phẩy thập phân
        may = random.Random(5)
        dong = [[f"C{i:02d}", f"2027-07-{3 + i // 4:02d}", "nước máy" if i % 2 else "nước gạo", f"{(12 if i % 2 else 13) + may.random():.1f}".replace(".", ","),
                 "", "B1", "giả lập", ""] for i in range(1, 21)]
        dong[4][3], dong[4][7] = "", "chậu đổ"
        def do_tay(c2):
            s = (c2 / "chang_2.py").read_text("utf-8"); viet(c2 / "chang_2.py", s.replace('LOI = "tap-duot"', 'LOI = "du-an"'))
        do_tay(c2); bang(c2 / "so-do/so-do.csv", dong, tach=";")
        ma, ra = py(c2, "dong_goi.py"); goc = (c2 / "du-lieu-goc.md").read_text("utf-8")
        ca("đo bằng tay: đọc chấm phẩy, dấu phẩy thập phân, không cần hàm nào", ma == 0 and "Tổng 20 dòng" in goc and "chang_2.py -> mã thoát 0" in ra, ra)
        ca("ô trống được báo, dòng vẫn còn trong dữ liệu gốc", "1 dòng ket_qua trống" in ra and "chậu đổ" in goc, ra)
        ca("có số giả lập thì báo và ghi rõ trong tệp", "có dữ liệu giả lập" in ra and "**CÓ DỮ LIỆU GIẢ LẬP.**" in goc, ra)
        ma, ra = py(c3, "chep_bai_cu.py")
        ca("đồ án nhận so-do, cong_cu từ Chặng 2", (c3 / "so-do/so-do.csv").exists() and (c3 / "cong_cu.py").exists() and not (c3 / "du-lieu-goc.md").exists(), ra)
        s = (c3 / "do_an.py").read_text("utf-8")
        viet(c3 / "do_an.py", s.replace('CU = "đối chứng"', 'CU = "nước máy"').replace('MOI = "cách mới"', 'MOI = "nước gạo"').replace('KIEU = "cap" ', 'KIEU = "nhom" '))
        ma, ra = py(c3, "do_an.py"); ca("đồ án hai nhóm: dùng phép trộn nhãn có sẵn khi em chưa chép hàm", ma == 0 and "bản có sẵn" in ra and "trộn nhãn" in ra, ra)
        giu = (c3 / "do_an.py").read_text("utf-8")
        viet(c3 / "do_an.py", s.replace('MOI = "cách mới"', 'MOI = "nước gạo"').replace('KIEU = "cap" ', 'KIEU = "muc-dat" '))
        ma, muc = py(c3, "do_an.py"); ca("đồ án so với mức đạt: chỉ cần một nhóm, không tính p", ma == 0 and "nước gạo: 10 số đo" in muc and "không tính p" in muc, muc)
        viet(c3 / "do_an.py", giu)
        dau = "| Tên | Số trong bài | Cách tính | Tệp | Nhóm | Điều kiện | Ghi chú |\n|---|---|---|---|---|---|---|\n"
        import re
        tb = {n: v for n, v in re.findall(r"(nước \w+): \d+ số đo, trung bình (\d+(?:,\d+)?)", ra)}
        viet(c3 / "so-khai.md", dau + f"| gạo | {tb['nước gạo']} | trung bình | so-do.csv | nước gạo | | |\n| máy | 99,5 | trung bình | so-do.csv | nước máy | | |\n"
             "| n | 20 | số dòng | so-do.csv | | | |\n| lạ | 5 | trung bình | khong-co.csv | | | |\n")
        viet(c3 / "tom-tat.md", f"Nhóm nước gạo cao trung bình {tb['nước gạo']} cm trên 20 dòng. Tăng 45% và 17/20 chậu.\n")
        ma, ra = py(c3, "dong_goi.py"); kq = (c3 / "ket-qua.md").read_text("utf-8")
        ca("tính lại trung bình: khớp thì khớp, sai thì báo", "khớp: 2, KHÔNG KHỚP: 2" in kq and "'máy'" in ra and "không thấy tệp" in ra, kq + ra)
        ca("số chưa khai và tỉ lệ thiếu mẫu số được nêu", "17/20" in ra and "45%" in ra, ra)
        viet(c3 / "tom-tat.md", "chữ " * 301); ma, ra = py(c3, "dong_goi.py"); ca("tóm tắt 301 chữ thì báo", "301 chữ, quá 300" in ra, ra)
        viet(c3 / "tom-tat.md", "chữ " * 300); ma, ra = py(c3, "dong_goi.py"); ca("tóm tắt 300 chữ thì không báo", "quá 300" not in ra, ra)

        # sửa số gõ nhầm: xoá trống dòng cũ, thêm dòng đúng thì không bị nhắc trùng; trùng thật thì vẫn nhắc
        _, c2, _ = moi(); do_tay(c2); nham = [["C1", "2027-07-15", "mới", "", "", "TV1", "giả lập", "gõ nhầm 16"], ["C1", "2027-07-15", "mới", "61", "", "TV1", "giả lập", ""]]
        bang(c2 / "so-do/so-do.csv", nham); _, ra = py(c2, "chang_2.py")
        ca("sửa gõ nhầm đúng cách thì không bị nhắc trùng mã", "trùng mã" not in ra and "mức đạt đã chốt" in ra, ra)
        bang(c2 / "so-do/so-do.csv", nham + [nham[1]]); _, ra = py(c2, "chang_2.py"); ca("hai dòng trùng thật thì vẫn nhắc", "trùng mã" in ra, ra)

        # thông tin cá nhân
        _, c2, _ = moi(); do_tay(c2); bang(c2 / "so-do/so-do.csv", dong)
        for ghi, chan in (("bạn B1: an.nguyen@gmail.com", 1), ("gọi 0912 345 678", 1), ("gọi 0912.345.678", 1), ("+84 912345678", 1), ("0243-825-1234", 1), ("024 3825 1234", 1),
                          ("ngày 2027-07-15, số 0,912345678", 0), ("0.912345678912", 0), ("mã 1234567890", 0), ("đo 09 12 lần", 0), ("SHA 0912345678ab", 1)):
            viet(c2 / "nhat-ki.md", "# Nhật kí\n\n" + ghi + "\n"); (c2 / "bai-nop.zip").unlink(missing_ok=True)
            ma, ra = py(c2, "dong_goi.py"); da_chan = ma != 0 and not (c2 / "bai-nop.zip").exists()
            ca(f"{'chặn' if chan else 'cho qua'}: {ghi}", da_chan == bool(chan) and (not chan or ghi.split()[-1] not in ra), ra)
        viet(c2 / "nhat-ki.md", "sạch\n"); xau = [list(d) for d in dong]; xau[0][7] = "mẹ bạn: 0987654321"; bang(c2 / "so-do/so-do.csv", xau)
        ma, ra = py(c2, "dong_goi.py"); ca("chặn số điện thoại nằm trong bảng số đo", ma != 0 and "du-lieu-goc.md, dòng" in ra and "0987654321" not in ra, ra)
        ma, ra = py(c2, "dong_goi.py", "--da-xem"); ca("--da-xem: vẫn tạo gói, có cảnh báo", ma == 0 and (c2 / "bai-nop.zip").exists() and "đã bỏ qua 1 chỗ" in ra, ra)
        bang(c2 / "so-do/so-do.csv", dong); viet(c2 / "nhat-ki.md", "Đo ở trường THCS Nguyễn Du\n")
        ma, ra = py(c2, "dong_goi.py"); ca("tên trường: cảnh báo, không chặn", ma == 0 and "tên trường" in ra, ra)

        # tên tệp có dấu lưu tách rời, mã hoá khác UTF-8
        viet(c2 / "nhat-ki.md", "sạch\n"); (c2 / "so-do/so-do.csv").unlink()
        bang(c2 / NFD("so-do/số đo tuần 1.csv"), dong); viet(c2 / NFD("ghi chú đo.md"), NFD("Đo ở nhà\n"))
        ma, ra = py(c2, "dong_goi.py"); ten = zipfile.ZipFile(c2 / "bai-nop.zip").namelist(); goc = (c2 / "du-lieu-goc.md").read_text("utf-8")
        ca("tên tệp dấu tách rời của macOS vào gói thành dấu liền", "ghi chú đo.md" in ten and "so-do/số đo tuần 1.csv" in goc and zipfile.ZipFile(c2 / "bai-nop.zip").read("ghi chú đo.md").decode() == "Đo ở nhà\n", ra)
        nfd = [[NFD(o) for o in d] if i % 2 else d for i, d in enumerate(dong)]; bang(c2 / NFD("so-do/số đo tuần 1.csv"), nfd)
        ma, ra = py(c2, "dong_goi.py"); goc = (c2 / "du-lieu-goc.md").read_text("utf-8"); ca("tên nhóm lẫn hai kiểu dấu vẫn gộp đúng hai nhóm", goc.split("## so-do")[0].count("| số đo tuần 1.csv |") == 2, goc[:900])
        viet(c2 / "nhat-ki.md", "nhật kí lưu kiểu UTF-16\n", "utf-16"); ma, ra = py(c2, "dong_goi.py")
        ca("tệp UTF-16 của Notepad đọc được", zipfile.ZipFile(c2 / "bai-nop.zip").read("nhat-ki.md").decode() == "nhật kí lưu kiểu UTF-16\n", ra)
        (c2 / "nhat-ki.md").write_bytes("Nh\xe2t k\xed do".encode("cp1252")); ma, ra = py(c2, "dong_goi.py"); ca("tệp không phải UTF-8: cảnh báo, không sập", ma == 0 and "không phải UTF-8" in ra, ra)
        viet(c2 / "ke-hoach.md.txt", "x"); ma, ra = py(c2, "dong_goi.py"); ca("đuôi .md.txt của Windows được nhắc", "đuôi .txt thừa" in ra, ra); (c2 / "ke-hoach.md.txt").unlink()
        (c2 / "so-do/do.xlsx").write_bytes(b"PK"); ma, ra = py(c2, "dong_goi.py"); ca("tệp .xlsx được nhắc đổi sang CSV", "do.xlsx máy không đọc được" in ra, ra)

        # bảng dài
        dai = [[f"M{i:04d}", "2027-07-15", ("cũ", "mới")[i % 2], i % 7, "nhiệt độ phòng", "B1", "đo thật", ""] for i in range(5000)]
        _, c2, _ = moi(); do_tay(c2); bang(c2 / "so-do/so-do.csv", dai); viet(c2 / "nhat-ki.md", "a" * 13000)
        ma, ra = py(c2, "dong_goi.py"); goc = (c2 / "du-lieu-goc.md").read_text("utf-8")
        ca("5.000 dòng: chép 40 dòng đầu, 40 dòng bốc thăm, dưới 12.000 kí tự", "Tổng 5000 dòng" in goc and "40 dòng đầu" in goc and "40 dòng bốc thăm" in goc and len(goc) <= 12000, (len(goc), goc[:800]))
        ca("tệp viết tay quá 12.000 kí tự thì báo", "nhat-ki.md dài 13000" in ra, ra)
        for i in range(31): viet(c2 / f"them{i}.py", "x = 1\n" * 400)
        ma, ra = py(c2, "dong_goi.py"); ca("quá 30 tệp và quá 60.000 kí tự thì báo", "người chấm chỉ đọc 30" in ra and "chỉ đọc 60000" in ra, ra)

        # lối tập dượt không đè số em tự ghi; mã hỏng; thư viện ảo
        _, c2, _ = moi(); bang(c2 / "so-do/so-do.csv", dong); cu = (c2 / "so-do/so-do.csv").read_bytes()
        with open(c2 / "cau-bao-cao.csv", "a", encoding="utf-8", newline="") as f: f.write("B1,\"cây, nước\",d07,,\nB2,sai mã,D99,,\n")
        ma, ra = py(c2, "chang_2.py"); ca("quên đổi LOI thì số tự ghi không bị đè", (c2 / "so-do/so-do.csv").read_bytes() == cu and "không ghi đè" in ra and "D01 tới D40" in ra, ra)
        viet(c2 / "chang_2.py", "import khong_co_thu_vien\n"); (c2 / ".venv").mkdir(); viet(c2 / ".venv/x.py", ""); (c2 / "moi truong").mkdir(); viet(c2 / "moi truong/pyvenv.cfg", ""); viet(c2 / "moi truong/y.py", "")
        ma, ra = py(c2, "dong_goi.py"); ten = zipfile.ZipFile(c2 / "bai-nop.zip").namelist()
        ca("chương trình hỏng: vẫn gom bài, có báo; thư mục môi trường không lọt vào", ma == 0 and "không chạy trọn" in ra and not any("x.py" in x or "y.py" in x for x in ten), ra)
        nha = Path.home().name
        viet(c2 / "chang_2.py", "from pathlib import Path\nprint(Path.home() / 'x', __file__)\n"); py(c2, "dong_goi.py")
        ca("đường dẫn thư mục nhà được che", nha not in (c2 / "ket-qua.md").read_text("utf-8"))
        ma, ra = py(c2, "cong_cu.py"); ca("cong_cu.py trống: kể đủ 13 hàm chưa chép", ra.count("chưa chép") == 13, ra)
        if (NEN / "bai-code").exists():      # bản thử trên máy công khai không mang theo lời giải
            import json
            lg = "\n\n".join((d / "loi_giai.py").read_text("utf-8") for d in sorted((NEN / "bai-code").iterdir()) if (d / "loi_giai.py").exists())
            g = (c2 / "cong_cu.py").read_text("utf-8").split("# Hết phần của em."); viet(c2 / "cong_cu.py", g[0] + lg + "\n\n# Hết phần của em." + g[1])
            ma, ra = py(c2, "cong_cu.py"); ca("chép 13 lời giải vào cong_cu.py: thử nhanh đạt cả 13", ra.count("ĐẠT") == 13, ra)
    print("Khung:", "đạt hết" if not hong else f"HỎNG {hong} ca")
    return bool(hong)

if __name__ == "__main__":
    sys.exit(main())
