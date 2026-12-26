"""Lệnh phụ của dự án. Chỉ dùng thư viện chuẩn, chạy giống nhau trên mọi máy.

uv run bx.py may                     xem máy, phiên bản, dung lượng
uv run bx.py ghi nap.py 2026-11-05   chạy lệnh và chép kết quả vào ket-qua.md
uv run bx.py ghi dbt build
uv run bx.py cai-airflow             cài Airflow vào .venv-airflow (chương 5)
uv run bx.py airflow dags list       gọi Airflow với đúng cài đặt của dự án
"""
import os
import platform
import re
import shutil
import subprocess
import sys
from pathlib import Path

GOC = Path(__file__).resolve().parent
WINDOWS = os.name == "nt"
AF = GOC / ".venv-airflow"
RANG_BUOC = ("https://raw.githubusercontent.com/apache/airflow/"
             "constraints-3.4.1/constraints-3.12.txt")
DAI_NHAT = 40      # ket-qua.md chỉ giữ chừng này dòng cho mỗi lệnh


def moi_truong():
    e = dict(os.environ)
    e.update(PYTHONUTF8="1", PYTHONIOENCODING="utf-8")
    return e


def tim(lenh):
    """'nap.py' thành [python, nap.py]; 'dbt' thành đường dẫn đầy đủ."""
    if lenh[0].endswith(".py"):
        return [sys.executable, "-u", *lenh]
    if lenh[0] == "airflow":
        return [sys.executable, "-u", str(GOC / "bx.py"), *lenh]
    chuong_trinh = shutil.which(lenh[0])
    if not chuong_trinh:
        sys.exit(f"Không tìm thấy lệnh {lenh[0]}. Bạn đã cài chưa?")
    return [chuong_trinh, *lenh[1:]]


def gon(dong):
    """Người chấm chỉ đọc 12.000 kí tự đầu: giữ kết quả, bỏ nhật ký nội bộ."""
    ra, trong_loi = [], False
    for d in dong:
        if d.startswith("Traceback "):
            trong_loi = True
        if trong_loi and (d.startswith((" ", "Traceback ")) or not d.strip()):
            continue                      # chỉ giữ dòng cuối của lỗi Python
        trong_loi = False
        viec = re.search(r"\[DAG TEST\] starting task_id=(\S+)", d)
        ket = re.search(r"DagRun Finished: (dag_id=\S+ logical_date=.*?,).*?(state=\w+)", d)
        if viec:
            d = f"-- việc {viec[1]}"
        elif ket:
            d = f"DagRun Finished: {ket[1]} {ket[2]}"
        elif re.search(r"\[(info|debug|warning) +\]", d):
            continue                      # nhật ký của chính Airflow
        d = re.sub(r"^\d\d:\d\d:\d\d *", "", d)      # giờ đầu dòng của dbt
        if not d.strip() or re.search(r"\bSTART\b.*\[RUN\]|^Registered adapter|^Concurrency:", d):
            continue
        ra.append(d if len(d) <= 140 else d[:137] + "...")
    return ra


def ghi(lenh):
    if not lenh:
        sys.exit("Thiếu lệnh. Ví dụ: uv run bx.py ghi nap.py 2026-11-05")
    dong = []
    with subprocess.Popen(tim(lenh), cwd=GOC, env=moi_truong(), encoding="utf-8",
                          errors="replace", stdout=subprocess.PIPE,
                          stderr=subprocess.STDOUT) as p:
        for d in p.stdout:
            print(d, end="", flush=True)
            dong.append(re.sub(r"\x1b\[[0-9;]*m", "", d.rstrip()))
    dong = gon(dong)
    if len(dong) > DAI_NHAT:
        bot = len(dong) - DAI_NHAT
        dong = dong[:10] + [f"... (bỏ bớt {bot} dòng ở giữa) ..."] + dong[10 + bot:]
    tep = GOC / "ket-qua.md"
    cu = tep.read_text(encoding="utf-8") if tep.exists() else "# Kết quả chạy\n"
    tep.write_text(cu + f"\n## `{' '.join(lenh)}`\n\n```text\n" + "\n".join(dong)
                   + f"\n```\n\nMã thoát: {p.returncode}\n", encoding="utf-8")
    print(f"[đã chép vào ket-qua.md, mã thoát {p.returncode}]")
    return p.returncode


def may():
    print("Hệ điều hành:", platform.system(), platform.release(), platform.machine())
    print("Python:", platform.python_version())
    from importlib import metadata
    for goi in ("duckdb", "dbt-core", "dbt-duckdb"):
        try:
            print(f"{goi}:", metadata.version(goi))
        except metadata.PackageNotFoundError:
            print(f"{goi}: chưa cài")
    print("Airflow:", "đã cài" if AF.exists() else "chưa cài")
    print("Ổ đĩa còn trống:", shutil.disk_usage(GOC).free // 10**9, "GB")
    return 0


def can_linux():
    if WINDOWS:
        sys.exit("Airflow không chạy thẳng trên Windows. Mở Ubuntu trong WSL2, chép "
                 "dự án sang đó\n(uv run dong_goi.py --mang-di) rồi chạy lại lệnh này. "
                 "Xem bài 5.1.2.")


def cai_airflow():
    can_linux()
    uv = os.environ.get("UV") or shutil.which("uv")
    if not uv:
        sys.exit("Hãy chạy bằng: uv run bx.py cai-airflow")
    if not (AF / "bin/python").exists():
        subprocess.run([uv, "venv", "--python", "3.12", str(AF)], check=True)
    subprocess.run([uv, "pip", "install", "--python", str(AF / "bin/python"),
                    "-r", str(GOC / "yeu-cau-airflow.txt"),
                    "--constraint", RANG_BUOC], check=True)
    return airflow(["db", "migrate"])


def airflow(lenh):
    can_linux()
    if not (AF / "bin/airflow").exists():
        sys.exit("Chưa cài Airflow. Chạy: uv run bx.py cai-airflow")
    e = moi_truong()
    e.pop("VIRTUAL_ENV", None)
    e.update({
        "PATH": f"{AF / 'bin'}{os.pathsep}{e['PATH']}",
        "AIRFLOW_HOME": str(GOC / ".airflow"),
        "AIRFLOW__CORE__DAGS_FOLDER": str(GOC / "dags"),
        "AIRFLOW__CORE__LOAD_EXAMPLES": "False",
        # Giao diện chỉ mở cho chính máy này, nên không hỏi mật khẩu.
        "AIRFLOW__API__HOST": "127.0.0.1",
        "AIRFLOW__CORE__SIMPLE_AUTH_MANAGER_ALL_ADMINS": "True",
    })
    try:
        return subprocess.run([str(AF / "bin/airflow"), *lenh], cwd=GOC, env=e).returncode
    except KeyboardInterrupt:
        return 130


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    viec, *con = sys.argv[1:] or [""]
    if viec == "may":
        return may()
    if viec == "ghi":
        return ghi(con)
    if viec == "cai-airflow":
        return cai_airflow()
    if viec == "airflow":
        return airflow(con)
    print(__doc__)
    return 2


if __name__ == "__main__":
    sys.exit(main())
