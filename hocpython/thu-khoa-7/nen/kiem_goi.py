"""Kiểm gói phát như một học viên: giải nén vào thư mục trống rồi chạy mọi lệnh trong README và HUONG-DAN.

    uv run --no-project nen/kiem_goi.py                       gói phat-hanh/khoa-72, Python 3.14
    uv run --no-project nen/kiem_goi.py --goi THƯ_MỤC --ban 3.11 --in

Kiểm thêm: SHA256, dong_goi.py với bài quá lớn, cổng giả từ chối đúng và chạy lại ra cùng kết quả.
Có mặt nen/doisoat/lop/5 (máy của người soạn) thì kiểm luôn gói không chứa lời giải và không cũ hơn nen/.
Chỉ dùng thư viện chuẩn, chạy được trên Windows, macOS, Linux.
"""
import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import zipfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import urlopen

NEN = Path(__file__).resolve().parent
# Lệnh cố ý kết thúc bằng mã khác 0
MA_THOAT = {
    "uv run doisoat du-lieu/don_hang.csv du-lieu/sao_ke_hong.jsonl": 1,
    "uv run ruff check bao_cao_cu.py": 1,
}
hong = []


def bao(dat, ten, them=""):
    print("ĐẠT " if dat else "HỎNG", ten, them)
    if not dat:
        hong.append(ten)


def chay(lenh, o, cho=300):
    r = subprocess.run(lenh, cwd=o, capture_output=True, encoding="utf-8", errors="replace",
                       env=os.environ | MOI_TRUONG, timeout=cho)
    return r.returncode, r.stdout + r.stderr


def cac_lenh(chu):
    """Lấy (thư mục, lệnh). Thư mục là câu 'thư mục `...`' gần nhất phía trên khối lệnh."""
    o = None
    trong = False
    for d in chu.splitlines():
        if d.startswith("```"):
            trong = not trong
        elif trong and d.startswith("uv "):
            yield o, d.strip()
        elif not trong and (m := re.search(r"thư mục `([^`]+)`:$", d)):
            o = m[1]


def chay_lenh(o, lenh, in_ra):
    if lenh == "uv run cong_gia.py":
        return thu_cong(o)
    dau = time.perf_counter()
    ma, ra = chay(lenh.split(), o)
    bao(ma == MA_THOAT.get(lenh, 0), f"{o.parent.name}/{o.name}> {lenh}",
        f"(mã {ma}, {time.perf_counter() - dau:.1f} giây)")
    if in_ra or ma != MA_THOAT.get(lenh, 0):
        print("    " + ra.rstrip().replace("\n", "\n    "))


def hoi(duong):
    try:
        with urlopen(f"http://127.0.0.1:8765{duong}", timeout=3) as r:
            return r.status, json.load(r)
    except HTTPError as e:
        e.close()
        return e.code, None
    except OSError:
        return 0, None


def thu_cong(o):
    p = subprocess.Popen(["uv", "run", "cong_gia.py"], cwd=o, env=os.environ | MOI_TRUONG,
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(100):
            if hoi("/thong-ke")[0] == 200:
                break
            time.sleep(0.2)
        bao(hoi("/dat-lai")[0] == 200, "uv run cong_gia.py bật được, trả lời ở cổng 8765")
        duong = [f"/giao-dich/{m}?lan={n}" for m in ("DH0022", "DH0003", "DH0188", "DH0156") for n in (1, 2)]
        duong += [f"/giao-dich/DH{i:04}?lan=1" for i in range(1, 60)]
        lan = []
        for _ in range(2):
            with ThreadPoolExecutor(5) as nhom:
                lan.append(list(nhom.map(hoi, duong)))
        bao(lan[0] == lan[1], "cổng giả: hỏi hai lần ra cùng kết quả")
        _, tk = hoi("/thong-ke")
        bao(tk["tu_choi"] == 0 and tk["nhieu_nhat"] == 5, "cổng giả: 5 lượt cùng lúc không bị từ chối oan", str(tk))
        co = {ma for ma, _ in lan[0]}
        bao(co == {0, 200, 404, 503}, "cổng giả: có đủ được, 404, 503 và treo quá hạn", str(sorted(co)))
        hoi("/dat-lai")
        with ThreadPoolExecutor(20) as nhom:
            ma = [m for m, _ in nhom.map(hoi, [f"/giao-dich/T{i}" for i in range(20)])]
        bao(ma.count(200) >= 5 and ma.count(429) >= 10, "cổng giả: 20 lượt cùng lúc thì từ chối",
            f"được {ma.count(200)}, từ chối {ma.count(429)}")
    finally:
        p.terminate()
        p.wait(10)


def thu_dong_goi(o):
    """dong_goi.py với bài quá lớn: phải cảnh báo đủ, tách ket-qua.md, bỏ thứ không cần."""
    for d in (".venv", "du-lieu", "dist"):
        (o / d).mkdir(exist_ok=True)
        (o / d / "bo.txt").write_text("không được vào", encoding="utf-8")
    (o / ".env").write_text("BI_MAT=1", encoding="utf-8")
    for i in range(35):
        (o / f"t{i}.py").write_text("x = 1\n", encoding="utf-8")
    (o / "dai.py").write_text("# dài\n" * 9000, encoding="utf-8")
    (o / "ps.txt").write_bytes("tiếng Việt từ PowerShell cũ".encode("utf-16"))
    khuc = "\n## `uv run x`\n\n" + "dòng kết quả\n" * 400
    (o / "ket-qua.md").write_text(khuc * 4, encoding="utf-8")
    ma, ra = chay(["uv", "run", "--no-project", "dong_goi.py"], o)
    with zipfile.ZipFile(o / "bai-nop.zip") as z:
        ten = z.namelist()
        kq = [len(z.read(t).decode()) for t in ten if t.startswith("ket-qua")]
        ps = z.read("ps.txt").decode()
    bao(ma == 0 and all(c in ra for c in ("người chấm chỉ đọc 30", "đọc 12000", "đọc 60000", "không phải UTF-8")),
        "dong_goi.py: cảnh báo quá 30 tệp, tệp quá 12.000, tổng quá 60.000, sai bảng mã")
    bao(len(kq) > 1 and max(kq) <= 12000 and "ket-qua.md" not in ten, "dong_goi.py: tách ket-qua.md", str(kq))
    bao(not any("bo.txt" in t or t in (".env", "dong_goi.py", "uv.lock") for t in ten),
        "dong_goi.py: bỏ .venv, dữ liệu, dist, tệp ẩn, tệp phát sẵn")
    bao(ps.startswith("tiếng Việt"), "dong_goi.py: đổi UTF-16 sang UTF-8")


def thu_ghi(o):
    """Lệnh ghi phải ra tiếng Việt đúng, kể cả khi bảng mã của máy không phải UTF-8."""
    mt = {k: v for k, v in os.environ.items() if k not in ("PYTHONUTF8", "PYTHONIOENCODING")}
    (o / "chao.py").write_text('print("Đối soát xong")\n', encoding="utf-8")
    (o / "ket-qua.md").unlink(missing_ok=True)
    subprocess.run(["uv", "run", "--no-project", "dong_goi.py", "ghi", "chao.py"], cwd=o, env=mt, check=True,
                   capture_output=True)
    chu = (o / "ket-qua.md").read_text(encoding="utf-8")
    bao("Đối soát xong" in chu and str(o) not in chu, "dong_goi.py ghi: tiếng Việt đúng trong ket-qua.md")


def kiem_sha(goi):
    khai = dict(reversed(d.split("  ")) for d in (goi / "SHA256.txt").read_text(encoding="utf-8").splitlines())
    that = {f.name: hashlib.sha256(f.read_bytes()).hexdigest() for f in goi.glob("*.zip")}
    bao(khai == that, "SHA256.txt khớp", f"{len(that)} tệp zip")


def kiem_lo(goi):
    """Chỉ chạy trên máy người soạn: gói không chứa lời giải."""
    def dong(chu):
        return {d.strip() for d in chu.splitlines() if len(d.strip()) >= 25 and "import" not in d}
    phat, ten = set(), []
    for z in goi.glob("*.zip"):
        with zipfile.ZipFile(z) as f:
            for t in f.namelist():
                ten.append(f"{z.name}:{t}")
                chu = f.read(t).decode("utf-8-sig")
                phat |= dong(chu)
                if re.search(rf"/Users/|{re.escape(Path.home().name)}|[\w.]+@[\w.]+\.\w+", chu) and not t.endswith("uv.lock"):
                    bao(False, f"{t} có đường dẫn hoặc email cá nhân")
    phat |= dong((goi / "README.md").read_text(encoding="utf-8"))
    goc = NEN.parent
    giai = [*NEN.glob("doisoat/lop/[56]/src/doisoat/*.py"), *NEN.glob("doisoat/lop/[56]/tests/*.py"),
            *NEN.glob("bai-code/*/loi_giai.py"), *NEN.glob("tim-loi/*/bang.md"), NEN / "doisoat/dap-an-du-lieu.json",
            NEN / "doisoat/sinh_du_lieu.py", *goc.glob("loi-giai/*/tot/*")]
    # do_io.py cho xem đúng mẫu Semaphore + gather mà bài 6.1.3 dạy, nên trùng nửa lời giải 6.1.4: chấp nhận
    giai.remove(NEN / "bai-code/6.1.4/loi_giai.py")
    giai = [g for g in giai if g.is_file()]  # bài kém cố ý giữ nhiều dòng của mã được phát
    nhieu = (0, "")
    for g in giai:
        d = dong(g.read_text(encoding="utf-8"))
        if len(d) >= 3:
            nhieu = max(nhieu, (len(d & phat) / len(d), str(g.relative_to(goc))))
    bao(nhieu[0] < 0.35, f"so {len(giai)} tệp lời giải với gói", f"trùng nhiều nhất {nhieu[0]:.0%} ({nhieu[1]})")
    cam = [t for t in ten if re.search(r"loi.?giai|dap-an|sinh_du_lieu|test_(so_sanh|tra_cuu|nguon|cli)|bang\.md", t)]
    bao(not cam, "không có tên tệp lời giải trong gói", str(cam or ""))
    with tempfile.TemporaryDirectory() as t:
        sys.path.insert(0, str(NEN))
        from dung_goi import dung
        dung(Path(t))

        # So nội dung, không so byte của tệp zip: zlib của Windows nén ra khác
        def ruot(z):
            with zipfile.ZipFile(z) as f:
                return {n: f.read(n) for n in f.namelist()}
        khac = [f.name for f in Path(t).glob("*.zip") if ruot(f) != ruot(goi / f.name)]
        bao(not khac, "dựng lại từ nen/ ra đúng nội dung gói", str(khac or ""))


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser()
    p.add_argument("--goi", type=Path, default=NEN.parent / "phat-hanh/khoa-72")
    p.add_argument("--ban", default="3.14")
    p.add_argument("--in", dest="in_ra", action="store_true")
    a = p.parse_args()
    global MOI_TRUONG
    # PYTHONUTF8: ở đây kết quả đi qua ống, còn học viên xem thẳng trên màn hình
    MOI_TRUONG = {"UV_PYTHON": a.ban, "PYTHONUTF8": "1", "NO_COLOR": "1"}
    kiem_sha(a.goi)
    if (NEN / "doisoat/lop/5").exists():
        kiem_lo(a.goi)
    # Python 3.11 trên Windows không mở được dự án trong thư mục có dấu tiếng Việt (tệp .pth đọc theo bảng mã máy)
    ten = "hoc python " if os.name == "nt" and a.ban == "3.11" else "Học Python "
    with tempfile.TemporaryDirectory(prefix=ten, ignore_cleanup_errors=True) as t:
        t = Path(t).resolve()
        for z in sorted(a.goi.glob("*.zip")):
            zipfile.ZipFile(z).extractall(t / z.stem)
        for o, lenh in cac_lenh((a.goi / "README.md").read_text(encoding="utf-8")):
            o = o if "/" in o else f"{o}/{o}"
            chay_lenh(t / o, lenh, a.in_ra)
        da = t / "khung-do-an/doisoat"
        c2 = t / "khung-chang-2/doisoat"
        shutil.copytree(c2, t / "thu-goi")
        for khung in (t / "khung-chang-1/chang-1", c2):
            for _, lenh in cac_lenh((khung / "HUONG-DAN.md").read_text(encoding="utf-8")):
                chay_lenh(khung, lenh, a.in_ra)
        # Đồ án: giải nén đè lên thư mục chặng 2, đúng như hướng dẫn
        shutil.copytree(da, c2, dirs_exist_ok=True)
        for _, lenh in cac_lenh((da / "HUONG-DAN.md").read_text(encoding="utf-8")):
            chay_lenh(c2, lenh, a.in_ra)
        thu_ghi(t / "thu-goi")
        thu_dong_goi(t / "thu-goi")
    print(f"{len(hong)} chỗ hỏng" if hong else "TẤT CẢ ĐẠT")
    return 1 if hong else 0


if __name__ == "__main__":
    sys.exit(main())
