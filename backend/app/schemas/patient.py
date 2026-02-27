from .user import UserBase, UserCreate, User


class PatientBase(UserBase):
    pass


class PatientCreate(UserCreate):
    pass


class Patient(User):
    pass
