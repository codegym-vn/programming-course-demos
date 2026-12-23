import re
from datetime import timedelta
from typing import Literal

from pydantic import (BaseModel, ConfigDict, Field, NaiveDatetime,
                      field_validator, model_validator)

EMAIL = re.compile(r"[^@\s]+@[^@\s]+\.[^@\s]+")


class UserCreate(BaseModel):
    email: str = Field(max_length=254)
    full_name: str = Field(min_length=1, max_length=100)
    password: str = Field(min_length=8, max_length=128)

    @field_validator("email")
    @classmethod
    def clean_email(cls, value: str) -> str:
        value = value.strip().lower()
        if not EMAIL.fullmatch(value):
            raise ValueError("Email không đúng dạng")
        return value

    @field_validator("password")
    @classmethod
    def strong_password(cls, value: str) -> str:
        if not (re.search(r"[a-z]", value) and re.search(r"[A-Z]", value)
                and re.search(r"[0-9]", value)):
            raise ValueError("Mật khẩu cần có chữ thường, chữ hoa và chữ số")
        return value


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: str
    full_name: str
    role: str


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"


class ServiceCreate(BaseModel):
    name: str = Field(min_length=3, max_length=100)
    kind: Literal["room", "consulting"]
    capacity: int = Field(ge=1, le=200)
    price_per_hour: int = Field(ge=0)

    @field_validator("name")
    @classmethod
    def clean_name(cls, value: str) -> str:
        value = " ".join(value.split())
        if len(value) < 3:
            raise ValueError("Tên dịch vụ cần ít nhất 3 ký tự")
        return value


class ServiceOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    kind: str
    capacity: int
    price_per_hour: int


class BookingCreate(BaseModel):
    service_id: int
    # NaiveDatetime: giờ Việt Nam, từ chối giá trị có kèm múi giờ
    start_at: NaiveDatetime
    end_at: NaiveDatetime

    @model_validator(mode="after")
    def check_duration(self) -> "BookingCreate":
        if self.end_at <= self.start_at:
            raise ValueError("end_at phải sau start_at")
        if not timedelta(minutes=30) <= self.end_at - self.start_at <= timedelta(minutes=240):
            raise ValueError("Lịch phải dài từ 30 đến 240 phút")
        return self


class BookingUpdate(BaseModel):
    status: Literal["confirmed", "cancelled"]


class BookingOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    service_id: int
    owner_id: int
    start_at: NaiveDatetime
    end_at: NaiveDatetime
    status: str
