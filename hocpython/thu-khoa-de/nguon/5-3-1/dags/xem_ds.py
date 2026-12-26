"""In ngày Airflow đưa cho mỗi lượt."""
import pendulum
from airflow.sdk import dag, task

VN = "Asia/Ho_Chi_Minh"


@dag(
    schedule="0 6 * * *",
    start_date=pendulum.datetime(
        2026, 11, 2, tz=VN),
    catchup=False,
)
def xem_ds():
    @task
    def in_ra(ds=None, logical_date=None):
        gio_vn = logical_date.in_timezone(VN)
        print("XEM ds:", ds)
        print("XEM giờ UTC:", logical_date)
        print("XEM giờ Việt Nam:", gio_vn)

    in_ra()


xem_ds()
