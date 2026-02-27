from pydantic import BaseModel
from .user import UserBase, User


class DoctorBase(UserBase):
    unique_id: str
    pin: str


class DoctorCreate(DoctorBase):
    password: str


class Doctor(User):
    unique_id: str
