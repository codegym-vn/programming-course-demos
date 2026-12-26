"""Chạy mọi lab [Lab] của khoá như học viên, so số với loi-giai/so-lieu.md.

    python3 lab/kiem_lab.py                    mọi chương (chương 5 cần Mac, Linux, WSL)
    python3 lab/kiem_lab.py --chuong 2 3       vài chương
    python3 lab/kiem_lab.py --giao-dien        thêm lab 5.4.1: mở airflow standalone rồi tắt
    python3 lab/kiem_lab.py --ghi              ghi số đo mới vào so-lieu.md
    python3 lab/kiem_lab.py --lam-viec DIR     nơi tạo dự án tạm (mặc định thư mục tạm)

Mỗi chương bắt đầu từ chính tệp moc-chuong-N.zip sẽ phát cho học viên, rồi chồng
dần từng lớp nguon/N-M-K như học viên sửa mã. Mọi lệnh đi qua `uv run`.
Chỉ dùng thư viện chuẩn, chạy được bằng Python 3.10 trở lên.
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request
import zipfile
from pathlib import Path

from ghep import chep_lop

GOC = Path(__file__).resolve().parent.parent
GOI = GOC / "phat-hanh/khoa-71"
WINDOWS = os.name == "nt"
A = "2026-11-01"
Z = "2026-11-14"


class Lech(Exception):
    pass


class DuAn:
    def __init__(self, thu_muc, in_ra=False):
        self.d, self.so, self.do, self.in_ra = Path(thu_muc), {}, {}, in_ra
        self.moi_truong = {k: v for k, v in os.environ.items()
                           if k not in ("VIRTUAL_ENV", "PYTHONUTF8", "PYTHONIOENCODING",
                                        "UV_RUN_RECURSION_DEPTH")}

    def mo_moc(self, chuong):
        goc = self.d
        if goc.exists():
            shutil.rmtree(goc)
        with zipfile.ZipFile(GOI / f"moc-chuong-{chuong}.zip") as z:
            z.extractall(goc)
        self.d = goc / "ben-xanh"

    def lop(self, ma):
        chep_lop(ma, self.d)

    def chay(self, *lenh, ma=0):
        kq = subprocess.run(["uv", "run", *lenh], cwd=self.d, env=self.moi_truong,
                            stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                            stderr=subprocess.STDOUT)
        ra = re.sub(r"\x1b\[[0-9;]*m", "", kq.stdout.decode("utf-8", "replace"))
        if self.in_ra:
            print("$ uv run", *lenh, "\n" + ra)
        if ma is not None and kq.returncode != ma:
            raise Lech(f"uv run {' '.join(lenh)}: mã thoát {kq.returncode}, chờ {ma}\n{ra[-3000:]}")
        return ra

    def hoi(self, tep, *them):
        """Chạy một tệp .sql bằng hoi.py, trả về danh sách dòng CSV."""
        return self.chay("hoi.py", tep, "--csv", *them).splitlines()

    def dbt(self, *lenh, ma=0):
        ra = self.chay("dbt", *lenh, ma=ma)
        kq = re.search(r"Done\. (PASS=.*?SKIP=\d+)", ra)
        return ra, kq and kq[1]

    def dag(self, ten, luc, ma=0):
        return self.chay("bx.py", "airflow", "dags", "test", ten, luc, ma=ma)

    def ghi(self, ma, ten, gia_tri):
        if isinstance(gia_tri, (list, tuple)):
            gia_tri = ", ".join(map(str, gia_tri))
        self.so[(ma, ten)] = " ".join(str(gia_tri).split())

    def can(self, dieu, loi):
        if not dieu:
            raise Lech(loi)


def dem(m, tep="nap.py"):
    return m.chay(tep, A, Z).count("dòng")


# ---------------------------------------------------------------- chương 1
def l_1_1_2(m):
    ra = m.chay("bx.py", "ghi", "sinh_du_lieu.py")
    m.ghi("1.1.2", "vận đơn, phiếu nộp tiền", re.findall(r"\d+", ra[ra.index("Đã sinh"):])[:2])
    m.can("Đã sinh" in (m.d / "ket-qua.md").read_text(encoding="utf-8"), "ket-qua.md thiếu")
    m.can("duckdb: 2.0.1" in m.chay("bx.py", "may"), "sai bản DuckDB")


def l_1_2_1(m):
    ra = m.hoi("lab/1-2-1-hoi-csv.sql")
    m.ghi("1.2.1", "tệp 05/11 theo trạng thái", " ".join(ra[-4:]))
    ra = m.hoi("lab/1-2-1-luu-kho.sql", "--ghi")
    m.ghi("1.2.1", "dòng, đơn, tệp trong kho", ra[-1])


def l_1_2_2(m):
    ra = m.chay("lab/1-2-2-parquet.py")
    co = re.findall(r"(\d+) MB", ra)
    m.ghi("1.2.2", "CSV, Parquet (MB)", co)
    m.do["1.2.2 giây đọc CSV, Parquet"] = re.findall(r"([\d.]+) giây", ra)
    m.can(not (m.d / "tam").exists(), "chưa xoá tệp tạm")


def l_1_3_1(m):
    ra = m.hoi("lab/1-3-1-dem.sql")
    m.ghi("1.3.1", "đã giao trong tệp 10/11: dòng, đơn", ra[-1])


def l_1_3_3(m):
    m.ghi("1.3.3", "dòng, giữ lại, bỏ đi", m.hoi("lab/1-3-3-ban-moi-nhat.sql")[-1])


# ---------------------------------------------------------------- chương 2
def l_2_1_2(m):
    m.chay("sinh_du_lieu.py")
    ra = m.chay("nap.py", "2026-11-10")
    m.ghi("2.1.2", "số dòng tệp 10/11", ra)


def l_2_2_1(m):
    m.ghi("2.2.1", "nạp nối thêm một lần: dòng đã giao, tiền", m.hoi("lab/2-2-1-dem.sql")[-1])
    m.chay("nap.py", "2026-11-10")
    m.ghi("2.2.1", "nạp nối thêm hai lần: dòng đã giao, tiền", m.hoi("lab/2-2-1-dem.sql")[-1])


def l_2_2_2(m):
    for _ in range(3):
        m.chay("nap.py", "2026-11-10")
    m.ghi("2.2.2", "xoá rồi chèn, chạy ba lần", m.hoi("lab/2-2-1-dem.sql")[-1])
    m.chay("gay_loi.py", "dong-hong", "2026-11-10")
    ra = m.chay("nap.py", "2026-11-10", ma=1)
    m.can("DỪNG" in ra and "chua ro" in ra, "không báo dòng hỏng")
    m.ghi("2.2.2", "sau lần nạp hỏng giữa chừng", m.hoi("lab/2-2-1-dem.sql")[-1])
    m.chay("gay_loi.py", "sua")


def l_2_3_1(m):
    m.ghi("2.3.1", "gộp hai ngày, chưa đổi cột", m.hoi("lab/2-3-1-doi-cot.sql")[-1])
    m.chay("gay_loi.py", "doi-cot", "2026-11-12")
    m.ghi("2.3.1", "gộp hai ngày, đã đổi cột", m.hoi("lab/2-3-1-doi-cot.sql")[-1])
    m.chay("gay_loi.py", "sua")
    m.chay("gay_loi.py", "doi-thu-tu", "2026-11-12")
    shutil.copy(GOC / "nguon/2-2-2/nap.py", m.d / "nap.py")
    m.chay("nap.py", "2026-11-12")
    m.ghi("2.3.1", "đảo cột, bản nạp cũ: mã bưu cục trong kho",
          " ".join(m.hoi("lab/2-3-1-dao-cot.sql")[1:]))
    m.lop("2-3-1")
    m.can("đổi cột" in m.chay("nap.py", "2026-11-12", ma=1), "không chặn đảo cột")
    m.chay("gay_loi.py", "sua")
    m.chay("gay_loi.py", "doi-cot", "2026-11-12")
    m.can("Thừa: ['thu_ho']" in m.chay("nap.py", "2026-11-12", ma=1), "không chặn đổi cột")
    m.chay("gay_loi.py", "sua")


def l_2_3_3(m):
    m.can(dem(m) == 14, "không nạp đủ 14 tệp")
    dem_tho = "select count(*) as n, sum(tien_thu_ho) as t from tho.van_don"
    truoc = m.hoi(dem_tho)[-1]
    m.ghi("2.3.3", "bảng thô 14 tệp: dòng, tiền", truoc)
    for loi, cau in (("mat-tep", "chưa có van_don_2026-11-12.csv"), ("lech-phieu", "lệch phiếu gửi")):
        m.chay("gay_loi.py", loi, "2026-11-12")
        ra = m.chay("nap.py", "2026-11-12", ma=1)
        m.can(cau in ra, f"{loi}: {ra}")
        if loi == "lech-phieu":
            m.ghi("2.3.3", "lệch phiếu ngày 12/11", ra.splitlines()[-1])
        m.can(m.hoi(dem_tho)[-1] == truoc, f"{loi}: kho bị đổi")
        m.chay("gay_loi.py", "sua")


# ---------------------------------------------------------------- chương 3
def l_3_1_2(m):
    m.chay("sinh_du_lieu.py")
    dem(m)
    subprocess.run(["uv", "add", "-q", "dbt-core==1.12.8", "dbt-duckdb==1.12.0"],
                   cwd=m.d, env=m.moi_truong, check=True)
    m.lop("3-1-2")
    m.can("All checks passed" in m.chay("dbt", "debug"), "dbt debug hỏng")
    m.ghi("3.1.2", "dbt run đầu tiên", m.dbt("run")[1])


def l_3_1_3(m):
    m.ghi("3.1.3", "dbt run hai model", m.dbt("run")[1])
    m.chay("dbt", "docs", "generate")
    m.can((m.d / "target/manifest.json").exists(), "không có manifest")


def l_3_2_1(m):
    m.dbt("run")
    m.ghi("3.2.1", "dòng thô, dòng sạch", m.hoi("lab/3-2-1-dem.sql")[-1])


def l_3_2_3(m):
    m.ghi("3.2.3", "loại bảng", " ".join(m.hoi("lab/3-2-3-view-hay-table.sql")[1:]))


def l_3_3_1(m):
    m.ghi("3.3.1", "dbt build, dữ liệu tốt", m.dbt("build")[1])
    m.chay("gay_loi.py", "buu-cuc-la", "2026-11-14")
    m.chay("nap.py", "2026-11-14")
    ra, kq = m.dbt("build", ma=1)
    m.ghi("3.3.1", "dbt build, bưu cục lạ", kq + " " + re.search(r"FAIL \d+ relationships", ra)[0])
    m.chay("gay_loi.py", "sua")
    m.chay("nap.py", "2026-11-14")


def l_3_3_3(m):
    (m.d / "kho.duckdb").unlink()
    m.chay("nap.py", A, "2026-11-11")
    m.chay("gay_loi.py", "doi-don-vi", "2026-11-12")
    m.can("dòng" in m.chay("nap.py", "2026-11-12"), "phiếu gửi không được bắt lỗi này")
    m.ghi("3.3.3", "tiền tệp 11/11 và 12/11", " ".join(m.hoi("lab/3-3-3-tien-theo-tep.sql")[-2:]))
    bo = ("--exclude", "tien_bat_thuong")
    m.ghi("3.3.3", "chưa có kiểm tra bất thường", m.dbt("build", *bo)[1])
    m.ghi("3.3.3", "có kiểm tra bất thường", m.dbt("build", ma=1)[1])
    m.chay("gay_loi.py", "sua")
    dem(m)
    m.ghi("3.3.3", "đã sửa tệp", m.dbt("build")[1])


def l_3_4_1(m):
    m.ghi("3.4.1", "đơn tạo, lệch ngày, 06/11 theo UTC, theo VN", m.hoi("lab/3-4-1-lech-ngay.sql")[-1])
    m.dbt("build")


def l_3_4_3(m):
    for tz in ("Asia/Ho_Chi_Minh", "UTC"):
        m.ghi("3.4.3", f"::date, phiên {tz}", m.hoi("lab/3-4-3-theo-may.sql", "--mui-gio", tz)[-1])
    m.ghi("3.4.3", "dbt build kèm unit test", m.dbt("build")[1])


# ---------------------------------------------------------------- chương 4
def l_4_1_1(m):
    m.chay("sinh_du_lieu.py")
    dem(m)
    m.ghi("4.1.1", "dbt build", m.dbt("build")[1])
    ra = m.hoi("lab/4-1-1-bao-cao.sql")
    m.ghi("4.1.1", "SG1 ngày 05/11", next(d for d in ra if ",SG1," in d))
    m.ghi("4.1.1", "dòng, đơn giao, tiền thu", ra[-1])


def l_4_1_2(m):
    m.dbt("run", "--full-refresh")
    dau = m.hoi("lab/4-1-1-bao-cao.sql")[-1]
    m.dbt("run")
    m.can(m.hoi("lab/4-1-1-bao-cao.sql")[-1] == dau, "chạy lại dbt làm đổi số")
    m.can("delete from" in m.chay("dbt", "--debug", "run").lower(), "chưa chạy nhánh cộng dồn")
    m.ghi("4.1.2", "cộng dồn: dòng, đơn giao, tiền thu", dau)


def l_4_2_1(m):
    m.ghi("4.2.1", "đơn giao 05/11 nhìn từ bốn sáng",
          " ".join(d.split(",")[1] for d in m.hoi("lab/4-2-1-bon-sang.sql")[1:]))
    m.ghi("4.2.1", "tới muộn 0, 1, 2, 3 ngày",
          " ".join(d.split(",")[1] for d in m.hoi("lab/4-2-1-tre-may-ngay.sql")[1:]))


def l_4_2_3(m):
    for lui in (0, 1, 2, 3):
        ra = m.chay("lab/4-2-3-tung-dem.py", str(lui))
        ma = 0 if lui == 3 else 1
        kiem = m.chay("dbt", "test", "--select", "khop_ban_tinh_lai", ma=ma)
        lech = re.search(r"Got (\d+) results", kiem)
        m.ghi("4.2.3", f"nhìn lại {lui} ngày: có, đủ, dòng lệch",
              re.findall(r"(\d+) đơn", ra) + [lech[1] if lech else "0"])


def l_4_3_1(m):
    (m.d / "kho.duckdb").unlink()
    m.chay("nap.py", A, "2026-11-08")
    m.chay("nap.py", "2026-11-10", Z)
    m.can("PASS freshness" in m.chay("dbt", "source", "freshness"), "độ mới không đạt")
    m.ghi("4.3.1", "độ mới đạt mà thiếu tệp ngày", m.hoi("lab/4-3-1-du-chua.sql")[-1])


# ---------------------------------------------------------------- chương 5
def l_5_1_2(m):
    t = time.time()
    m.chay("bx.py", "cai-airflow")
    m.do["5.1.2 giây cài Airflow"] = round(time.time() - t)
    m.can("3.4.1" in m.chay("bx.py", "airflow", "version"), "sai bản Airflow")


def l_5_1_3(m):
    ra = m.dag("hai_viec", "2026-11-05T06:00:00+07:00")
    m.can("Sáng nay có 14 tệp" in ra and "state=success" in ra, ra[-2000:])


def l_5_2_1(m):
    m.chay("sinh_du_lieu.py")
    m.chay("nap.py", A, "2026-11-03")
    t = time.time()
    ra = m.dag("ben_xanh", "2026-11-05T06:00:00+07:00")
    m.do["5.2.1 giây một lượt dags test"] = round(time.time() - t)
    m.ghi("5.2.1", "dbt build trong DAG", re.search(r"PASS=\d+ WARN=\d+ ERROR=\d+ SKIP=\d+", ra)[0])
    m.ghi("5.2.1", "báo cáo 04/11", (m.d / "bao-cao/2026-11-04.md")
          .read_text(encoding="utf-8").splitlines()[2])


def l_5_2_2(m):
    m.chay("gay_loi.py", "doi-don-vi", "2026-11-05")
    ra = m.dag("ben_xanh", "2026-11-06T06:00:00+07:00", ma=1)
    m.ghi("5.2.2", "tệp sai đơn vị", re.search(r"PASS=\d+ WARN=\d+ ERROR=\d+ SKIP=\d+", ra)[0])
    m.can(not (m.d / "bao-cao/2026-11-05.md").exists(), "vẫn phát hành báo cáo sai")
    m.chay("gay_loi.py", "sua")
    m.dag("ben_xanh", "2026-11-06T06:00:00+07:00")
    m.ghi("5.2.2", "báo cáo 05/11 sau khi sửa", (m.d / "bao-cao/2026-11-05.md")
          .read_text(encoding="utf-8").splitlines()[2])


def l_5_2_4(m):
    ra = m.chay("lab/5-2-4-khoa-kho.py")
    m.can(re.findall(r"mã thoát (\d)", ra) == ["1", "0"], ra)
    m.do["5.2.4 lỗi khoá"] = next(d.strip() for d in ra.splitlines() if "Error" in d)[:110]


def l_5_3_1(m):
    for gio in ("06", "08"):
        ra = m.dag("xem_ds", f"2026-11-05T{gio}:00:00+07:00")
        m.ghi("5.3.1", f"ds của lượt {gio}:00 ngày 05/11", re.search(r"XEM ds: (\S+)", ra)[1])


def l_5_3_3(m):
    for ngay in ("07", "08", "09"):
        m.dag("ben_xanh", f"2026-11-{ngay}T06:00:00+07:00")
    lay = lambda: m.hoi("select sum(don_giao) as d, sum(tien_thu) as t from main_bao_cao.bao_cao_ngay")[-1]
    dau = lay()
    m.ghi("5.3.3", "sau khi chạy bù 06, 07, 08/11: đơn giao, tiền", dau)
    m.dag("ben_xanh", "2026-11-08T06:00:00+07:00")
    m.can(lay() == dau, "chạy lại một lượt làm đổi số")
    m.can(len(list((m.d / "bao-cao").glob("*.md"))) == 5, "thiếu báo cáo")


def l_5_4_1(m):
    """standalone: chờ sẵn sàng, chạy bù qua bộ lập lịch, rồi tắt cả nhóm tiến trình."""
    t = time.time()
    nhat_ky = open(m.d / "standalone.log", "wb")
    p = subprocess.Popen(["uv", "run", "bx.py", "airflow", "standalone"], cwd=m.d, env=m.moi_truong,
                         stdin=subprocess.DEVNULL, stdout=nhat_ky, stderr=subprocess.STDOUT,
                         start_new_session=True)
    try:
        while True:
            try:
                d = json.load(urllib.request.urlopen(
                    "http://127.0.0.1:8080/api/v2/monitor/health", timeout=3))
                if d["scheduler"]["status"] == "healthy" and d["dag_processor"]["status"] == "healthy":
                    break
            except (OSError, ValueError, KeyError, TypeError):
                pass
            m.can(time.time() - t < 240 and p.poll() is None, "standalone không lên")
            time.sleep(2)
        m.do["5.4.1 giây tới lúc giao diện sẵn sàng"] = round(time.time() - t)
        m.chay("bx.py", "airflow", "dags", "unpause", "ben_xanh")
        m.chay("bx.py", "airflow", "backfill", "create", "--dag-id", "ben_xanh",
               "--from-date", "2026-11-09", "--to-date", "2026-11-12",
               # max_active_runs=1 của DAG không áp cho chạy bù: thiếu dòng dưới thì các
               # lượt chạy cùng lúc, tranh nhau kho DuckDB và nạp sai thứ tự ngày.
               "--max-active-runs", "1")
        cho = [m.d / f"bao-cao/2026-11-{n}.md" for n in ("09", "10", "11")]
        while not all(f.exists() for f in cho):
            m.can(time.time() - t < 300, "chạy bù qua bộ lập lịch không xong")
            time.sleep(3)
        m.do["5.4.1 báo cáo sau backfill create"] = [f.stem for f in cho]
    finally:
        os.killpg(p.pid, 15)
        try:
            p.wait(40)
        except subprocess.TimeoutExpired:
            os.killpg(p.pid, 9)
        nhat_ky.close()


# ---------------------------------------------------------------- chương 6
def l_6_1_2(m):
    m.chay("sinh_du_lieu.py")
    dem(m)
    # Lúc sự cố xảy ra, đường ống chưa có kiểm tra "không ở tương lai".
    (m.d / "tests/khong_o_tuong_lai.sql").unlink(missing_ok=True)
    m.dbt("build")
    dung = m.hoi("lab/6-1-2-lop-bao-cao.sql")[1:]
    m.chay("gay_loi.py", "lech-gio", "2026-11-10")
    m.chay("nap.py", "2026-11-10")
    m.ghi("6.1.2", "dbt build khi SG1 lệch giờ", m.dbt("build", "--full-refresh")[1])
    sai = m.hoi("lab/6-1-2-lop-bao-cao.sql")[1:]
    m.ghi("6.1.2", "báo cáo SG1 đúng", " ".join(d for d in dung if d[8:10] in ("09", "10", "11")))
    m.ghi("6.1.2", "báo cáo SG1 sai", " ".join(d for d in sai if d[8:10] in ("09", "10", "11")))
    m.ghi("6.1.2", "lớp sạch, dòng ở tương lai", " ".join(m.hoi("lab/6-1-2-lop-sach.sql")[1:]))
    m.can("SG1" not in " ".join(m.hoi("lab/6-1-2-lop-tho.sql")[1:]) , "lớp thô không như chờ")
    m.lop("6-1-2")
    ra, kq = m.dbt("build", ma=1)
    m.ghi("6.1.2", "sau khi thêm kiểm tra", kq + " " + re.search(r"FAIL \d+ khong_o_tuong_lai", ra)[0])
    m.chay("gay_loi.py", "sua")
    m.chay("nap.py", "2026-11-10")
    m.ghi("6.1.2", "sau khi sửa và chạy bù", m.dbt("build", "--full-refresh")[1])
    m.can(m.hoi("lab/6-1-2-lop-bao-cao.sql")[1:] == dung, "chạy bù chưa trả đúng số cũ")


LAB = [(k[2:].replace("_", "-"), v) for k, v in list(globals().items()) if k.startswith("l_")]


def doc_so(tep):
    if not tep.exists():
        return {}
    chu = tep.read_text(encoding="utf-8").split("<!-- lab -->")
    ra = {}
    for d in (chu[1].splitlines() if len(chu) > 2 else []):
        o = [x.strip() for x in d.strip("| ").split(" | ")]
        if len(o) == 3 and re.fullmatch(r"\d\.\d\.\d", o[0]):
            ra[(o[0], o[1])] = o[2].strip("`")
    return ra


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser()
    p.add_argument("--chuong", nargs="*", type=int, default=[1, 2, 3, 4, 5, 6])
    p.add_argument("--giao-dien", action="store_true")
    p.add_argument("--ghi", action="store_true")
    p.add_argument("--in", dest="in_ra", action="store_true")
    p.add_argument("--lam-viec")
    p.add_argument("--so-lieu", type=Path, default=GOC / "loi-giai/so-lieu.md")
    a = p.parse_args()
    lam = Path(a.lam_viec or tempfile.mkdtemp(prefix="kiem-lab-"))
    moi, do, hong = {}, {}, 0
    for c in a.chuong:
        if c == 5 and WINDOWS:
            print("Chương 5: bỏ qua, Airflow không chạy trên Windows gốc")
            continue
        m = DuAn(lam / f"chuong-{c}", a.in_ra)
        m.mo_moc(c)
        for ma, ham in LAB:
            if int(ma[0]) != c or (ma == "5-4-1" and not a.giao_dien):
                continue
            if ma != "6-1-2" and (GOC / "nguon" / ma).exists():
                m.lop(ma)
            t = time.time()
            try:
                ham(m)
                print(f"đạt   {ma.replace('-', '.')}  {time.time() - t:5.1f} giây", flush=True)
            except (Lech, subprocess.CalledProcessError, IndexError, TypeError) as loi:
                hong += 1
                print(f"HỎNG  {ma.replace('-', '.')}  {type(loi).__name__}: {loi}", flush=True)
        moi.update(m.so)
        do.update(m.do)
    for k, v in do.items():
        print("đo:", k, v)
    if a.ghi:
        cu = {**doc_so(a.so_lieu), **moi}
        bang = "\n".join(f"| {k[0]} | {k[1]} | `{v}` |" for k, v in sorted(cu.items(), key=lambda x: x[0][0]))
        chu = a.so_lieu.read_text(encoding="utf-8").split("<!-- lab -->")
        chu[1] = f"\n| Lab | Số | Giá trị |\n|---|---|---|\n{bang}\n"
        a.so_lieu.write_text("<!-- lab -->".join(chu), encoding="utf-8")
        print("Đã ghi", len(moi), "số vào", a.so_lieu)
    else:
        cu = doc_so(a.so_lieu)
        for k, v in moi.items():
            if cu.get(k) != v:
                hong += 1
                print(f"LỆCH  {k[0]} {k[1]}: đo {v} | trong sổ {cu.get(k)}")
        print(f"So {len(moi)} số với {a.so_lieu.name}")
    if not a.lam_viec:
        shutil.rmtree(lam, ignore_errors=True)
    print("KẾT QUẢ:", "đạt hết" if not hong else f"{hong} chỗ hỏng")
    sys.exit(1 if hong else 0)


if __name__ == "__main__":
    main()
