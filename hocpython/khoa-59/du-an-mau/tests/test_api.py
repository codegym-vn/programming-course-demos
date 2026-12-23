import jwt
import pytest
from sqlalchemy import func, select

from app.models import Booking, User
from app.security import create_token

LAN, AN, BINH, CHI = 1, 2, 3, 4  # Lan là admin


def slot(start, end, service_id=1):
    return {"service_id": service_id, "start_at": f"2027-01-11T{start}",
            "end_at": f"2027-01-11T{end}"}


# --- Đăng ký, đăng nhập ---

def test_register_never_returns_password(client):
    body = {"email": " Dung@SaoViet.example ", "full_name": "Dung", "password": "MatKhau2027",
            "role": "admin"}
    r = client.post("/auth/register", json=body)
    assert r.status_code == 201
    assert r.json() == {"id": 5, "email": "dung@saoviet.example", "full_name": "Dung",
                        "role": "member"}


def test_register_duplicate_email(client):
    body = {"email": "AN@saoviet.example", "full_name": "An 2", "password": "MatKhau2027"}
    assert client.post("/auth/register", json=body).status_code == 409


@pytest.mark.parametrize("email, password", [
    ("khong-phai-email", "MatKhau2027"), ("e@saoviet.example", "Ngan1"),
    ("e@saoviet.example", "khongcochuhoa1"), ("e@saoviet.example", "KhongCoChuSo"),
])
def test_register_bad_input(client, email, password):
    r = client.post("/auth/register", json={"email": email, "full_name": "E", "password": password})
    assert r.status_code == 422


def test_login_then_call_api(client):
    r = client.post("/auth/login", data={"username": "an@saoviet.example",
                                         "password": "AnDatLich2027"})
    assert r.status_code == 200
    headers = {"Authorization": f"Bearer {r.json()['access_token']}"}
    assert client.get("/bookings", headers=headers).status_code == 200


@pytest.mark.parametrize("email", ["an@saoviet.example", "la@saoviet.example"])
def test_login_failure_does_not_reveal_which_part_is_wrong(client, email):
    r = client.post("/auth/login", data={"username": email, "password": "SaiMatKhau1"})
    assert r.status_code == 401
    assert r.json()["detail"] == "Email hoặc mật khẩu không đúng"


def test_password_is_hashed_in_database(db):
    stored = db.scalar(select(User.hashed_password).where(User.id == AN))
    assert stored.startswith("pbkdf2_sha256$") and "AnDatLich2027" not in stored


# --- Token ---

def bad_tokens():
    return {
        "het_han": create_token(AN, minutes=-1),
        "sai_khoa": jwt.encode({"sub": "2", "exp": 4102444800}, "x" * 32, algorithm="HS256"),
        "khong_ky": jwt.encode({"sub": "2", "exp": 4102444800}, None, algorithm="none"),
        "thieu_exp": jwt.encode({"sub": "2"}, "khoa-chi-dung-khi-chay-test-0123456789",
                                algorithm="HS256"),
        "nguoi_la": create_token(999),
        "rac": "abc",
    }


@pytest.mark.parametrize("name", ["het_han", "sai_khoa", "khong_ky", "thieu_exp", "nguoi_la", "rac"])
def test_bad_token(client, name):
    headers = {"Authorization": f"Bearer {bad_tokens()[name]}"}
    assert client.get("/bookings", headers=headers).status_code == 401


# --- Dịch vụ ---

def test_services_hide_inactive_and_filter(client):
    assert [s["id"] for s in client.get("/services").json()] == [1, 2, 3, 4, 5]
    assert [s["id"] for s in client.get("/services?kind=consulting").json()] == [3, 4]
    assert client.get("/services/6").status_code == 404


def test_create_service_duplicate_name_with_accents(client, auth):
    body = {"name": "PHÒNG HỌP  HOA SEN", "kind": "room", "capacity": 5, "price_per_hour": 0}
    assert client.post("/services", json=body, headers=auth(LAN)).status_code == 409


@pytest.mark.parametrize("user_id, expected", [(None, 401), (AN, 403), (LAN, 201)])
def test_only_admin_creates_service(client, auth, user_id, expected):
    body = {"name": "Phòng họp Mới", "kind": "room", "capacity": 6, "price_per_hour": 180000}
    headers = auth(user_id) if user_id else {}
    assert client.post("/services", json=body, headers=headers).status_code == expected


# --- Đặt lịch ---

@pytest.mark.parametrize("start, end, expected", [
    ("10:00", "11:00", 409),  # đè lên cả lịch 2 và lịch 3
    ("09:15", "10:15", 409),  # nằm gọn trong lịch 2
    ("07:30", "11:30", 409),  # trùm lên nhiều lịch
    ("11:30", "12:30", 201),  # chạm biên sau lịch 3
    ("07:00", "08:00", 201),  # chạm biên trước lịch 1
    ("13:00", "13:30", 201),  # đúng 30 phút
    ("13:00", "13:29", 422),
    ("13:00", "17:00", 201),  # đúng 240 phút
    ("13:00", "17:01", 422),
    ("14:00", "14:00", 422),
])
def test_booking_time_rules(client, auth, start, end, expected):
    r = client.post("/bookings", json=slot(start, end), headers=auth(CHI))
    assert r.status_code == expected


def test_server_decides_owner_and_status(client, auth):
    body = slot("13:00", "14:00") | {"owner_id": BINH, "status": "confirmed"}
    r = client.post("/bookings", json=body, headers=auth(AN))
    assert (r.json()["owner_id"], r.json()["status"]) == (AN, "pending")


def test_booking_rejects_timezone_and_unknown_service(client, auth):
    body = slot("13:00", "14:00") | {"start_at": "2027-01-11T13:00Z"}
    assert client.post("/bookings", json=body, headers=auth(AN)).status_code == 422
    for service_id in (6, 99):
        r = client.post("/bookings", json=slot("13:00", "14:00", service_id), headers=auth(AN))
        assert r.status_code == 404


def test_conflict_leaves_no_trace(client, auth, db):
    before = db.scalar(select(func.count(Booking.id)))
    client.post("/bookings", json=slot("10:00", "11:00"), headers=auth(CHI))
    assert db.scalar(select(func.count(Booking.id))) == before


def test_cancel_frees_the_slot(client, auth):
    assert client.patch("/bookings/2", json={"status": "cancelled"},
                        headers=auth(AN)).status_code == 200
    assert client.post("/bookings", json=slot("09:00", "10:00"),
                       headers=auth(CHI)).status_code == 201


def test_cancelled_booking_cannot_come_back(client, auth):
    r = client.patch("/bookings/5", json={"status": "confirmed"}, headers=auth(LAN))
    assert r.status_code == 409


# --- Phân quyền ---

@pytest.mark.parametrize("user_id, method, path, body, expected", [
    (None, "GET", "/bookings", None, 401),
    (None, "GET", "/bookings/3", None, 401),
    (None, "PATCH", "/bookings/3", {"status": "cancelled"}, 401),
    (AN, "GET", "/bookings/3", None, 403),
    (AN, "PATCH", "/bookings/3", {"status": "cancelled"}, 403),
    (BINH, "GET", "/bookings/3", None, 200),
    (BINH, "PATCH", "/bookings/3", {"status": "confirmed"}, 403),
    (BINH, "PATCH", "/bookings/3", {"status": "cancelled"}, 200),
    (LAN, "GET", "/bookings/3", None, 200),
    (LAN, "PATCH", "/bookings/3", {"status": "confirmed"}, 200),
    (AN, "GET", "/bookings/999", None, 404),
])
def test_permission_matrix(client, auth, user_id, method, path, body, expected):
    headers = auth(user_id) if user_id else {}
    assert client.request(method, path, json=body, headers=headers).status_code == expected


def test_list_only_shows_own_bookings(client, auth):
    mine = client.get("/bookings", headers=auth(AN)).json()
    assert [b["id"] for b in mine] == [1, 2, 6, 10]
    assert len(client.get("/bookings", headers=auth(LAN)).json()) == 10


def test_filter_and_pagination(client, auth):
    r = client.get("/bookings?status=pending&limit=1&offset=1", headers=auth(AN))
    assert [b["id"] for b in r.json()] == [10]
    assert len(client.get("/bookings?limit=0&offset=-5", headers=auth(LAN)).json()) == 1
    assert client.get("/bookings?limit=5000", headers=auth(LAN)).status_code == 200


# --- Cô lập: hai test ghi cùng một khung giờ, test nào cũng phải thấy dữ liệu sạch ---

@pytest.mark.parametrize("run", [1, 2])
def test_each_test_has_its_own_database(client, auth, run):
    r = client.post("/bookings", json=slot("15:00", "16:00"), headers=auth(AN))
    assert (r.status_code, r.json()["id"]) == (201, 11)
