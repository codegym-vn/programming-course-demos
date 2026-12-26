from typing import Literal

from fastapi import APIRouter, HTTPException
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError

from app.deps import AdminUser, DbSession, PageParams
from app.models import Service
from app.schemas import ServiceCreate, ServiceOut

router = APIRouter(prefix="/services", tags=["services"])


@router.get("", response_model=list[ServiceOut])
def list_services(db: DbSession, page: PageParams,
                  kind: Literal["room", "consulting"] | None = None):
    query = select(Service).where(Service.is_active)
    if kind is not None:
        query = query.where(Service.kind == kind)
    return db.scalars(query.order_by(Service.id).limit(page.limit).offset(page.offset)).all()


@router.get("/{service_id}", response_model=ServiceOut)
def get_service(service_id: int, db: DbSession):
    service = db.get(Service, service_id)
    if service is None or not service.is_active:
        raise HTTPException(404, "Không tìm thấy dịch vụ")
    return service


@router.post("", response_model=ServiceOut, status_code=201)
def create_service(data: ServiceCreate, db: DbSession, _admin: AdminUser):
    service = Service(**data.model_dump(), name_key=data.name.lower())
    db.add(service)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(409, "Tên dịch vụ đã tồn tại")
    return service
