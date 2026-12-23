from typing import Literal

from fastapi import APIRouter, HTTPException
from sqlalchemy import select, update

from app.deps import CurrentUser, DbSession, PageParams
from app.models import Booking, Service, User
from app.schemas import BookingCreate, BookingOut, BookingUpdate

router = APIRouter(prefix="/bookings", tags=["bookings"])


def get_own_booking(booking_id: int, user: User, db: DbSession) -> Booking:
    """Lấy lịch và kiểm tra quyền sở hữu ở một chỗ duy nhất."""
    booking = db.get(Booking, booking_id)
    if booking is None:
        raise HTTPException(404, "Không tìm thấy lịch")
    if user.role != "admin" and booking.owner_id != user.id:
        raise HTTPException(403, "Bạn không có quyền với lịch này")
    return booking


@router.post("", response_model=BookingOut, status_code=201)
def create_booking(data: BookingCreate, user: CurrentUser, db: DbSession):
    # Lệnh UPDATE không đổi dữ liệu, chỉ để giữ khoá ghi đến lúc commit.
    # Nhờ vậy hai người đặt cùng lúc sẽ được xử lý lần lượt.
    locked = db.execute(update(Service)
                        .where(Service.id == data.service_id, Service.is_active)
                        .values(capacity=Service.capacity))
    if locked.rowcount == 0:
        raise HTTPException(404, "Không tìm thấy dịch vụ")
    conflict = db.scalar(select(Booking.id).where(
        Booking.service_id == data.service_id,
        Booking.status != "cancelled",
        Booking.start_at < data.end_at,
        Booking.end_at > data.start_at,
    ).limit(1))
    if conflict is not None:
        raise HTTPException(409, "Khung giờ này đã có người đặt")
    booking = Booking(**data.model_dump(), owner_id=user.id, status="pending")
    db.add(booking)
    db.commit()
    return booking


@router.get("", response_model=list[BookingOut])
def list_bookings(user: CurrentUser, db: DbSession, page: PageParams,
                  status: Literal["pending", "confirmed", "cancelled"] | None = None):
    query = select(Booking)
    if user.role != "admin":
        query = query.where(Booking.owner_id == user.id)
    if status is not None:
        query = query.where(Booking.status == status)
    query = query.order_by(Booking.start_at, Booking.id)
    return db.scalars(query.limit(page.limit).offset(page.offset)).all()


@router.get("/{booking_id}", response_model=BookingOut)
def get_booking(booking_id: int, user: CurrentUser, db: DbSession):
    return get_own_booking(booking_id, user, db)


@router.patch("/{booking_id}", response_model=BookingOut)
def update_booking(booking_id: int, data: BookingUpdate, user: CurrentUser, db: DbSession):
    booking = get_own_booking(booking_id, user, db)
    if data.status == "confirmed" and user.role != "admin":
        raise HTTPException(403, "Chỉ quản trị viên được xác nhận lịch")
    # Điều kiện nằm ngay trong câu UPDATE: lịch đã huỷ không thể sống lại
    changed = db.execute(update(Booking)
                         .where(Booking.id == booking_id, Booking.status != "cancelled")
                         .values(status=data.status))
    if changed.rowcount == 0:
        raise HTTPException(409, "Lịch đã huỷ, hãy đặt lịch mới")
    db.commit()
    db.refresh(booking)
    return booking
