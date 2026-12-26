"""DAG đầu tiên: hai việc nối nhau."""
import pendulum
from airflow.sdk import dag, task

VN = "Asia/Ho_Chi_Minh"


@dag(
    schedule="0 6 * * *",
    start_date=pendulum.datetime(
        2026, 11, 2, tz=VN),
    catchup=False,
)
def hai_viec():
    @task
    def dem_tep():
        so = 14
        print("Nhận được", so, "tệp")
        return so

    @task
    def bao_cao(so):
        print("Sáng nay có", so, "tệp")

    bao_cao(dem_tep())


hai_viec()
