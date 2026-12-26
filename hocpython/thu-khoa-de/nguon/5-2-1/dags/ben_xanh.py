"""06:00 mỗi sáng, giờ Việt Nam:
nạp tệp hôm qua, biến đổi, kiểm tra,
rồi mới phát hành."""
import subprocess
from pathlib import Path

import pendulum
from airflow.sdk import dag, task

GOC = Path(__file__).resolve().parent.parent
# dbt ở môi trường riêng, tách khỏi Airflow
BIN = GOC / ".venv/bin"
VN = "Asia/Ho_Chi_Minh"


def chay(*lenh):
    kq = subprocess.run(
        [str(x) for x in lenh], cwd=GOC,
        text=True, stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT)
    print(kq.stdout)
    if kq.returncode:
        raise RuntimeError(
            f"Lệnh lỗi, mã {kq.returncode}")


@dag(
    schedule="0 6 * * *",
    start_date=pendulum.datetime(
        2026, 11, 2, tz=VN),
    catchup=False,
    max_active_runs=1,
    default_args={
        "retries": 1,
        "retry_delay":
            pendulum.duration(seconds=5),
    },
)
def ben_xanh():
    @task
    def ngay_can_nap(logical_date=None):
        gio_vn = logical_date.in_timezone(VN)
        hom_qua = gio_vn.subtract(days=1)
        return hom_qua.to_date_string()

    @task
    def nap(ngay):
        chay(BIN / "python", "nap.py", ngay)

    @task
    def bien_doi_va_kiem():
        chay(BIN / "dbt", "build")

    @task
    def phat_hanh(ngay):
        chay(BIN / "python",
             "phat_hanh.py", ngay)

    ngay = ngay_can_nap()
    (nap(ngay) >> bien_doi_va_kiem()
        >> phat_hanh(ngay))


ben_xanh()
