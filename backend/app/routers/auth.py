from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from jose import jwt
from datetime import datetime, timedelta, timezone
from ..database import get_db
from ..core.config import settings
from ..crud import crud_patient, crud_doctor
from ..schemas import patient as patient_schemas, doctor as doctor_schemas
from ..schemas.patient import Patient as PatientSchema
from ..schemas.doctor import Doctor as DoctorResponseSchema
from ..models.doctor import Doctor as DoctorModel
from ..crud.crud_user import verify_password

router = APIRouter()


class LoginRequest(BaseModel):
    username: str
    password: str


def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + \
        timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


@router.post("/register/patient", response_model=PatientSchema)
def register_patient(patient: patient_schemas.PatientCreate, db: Session = Depends(get_db)):
    db_patient = crud_patient.get_patient_by_phone(db, patient.phone)
    if db_patient:
        raise HTTPException(status_code=400, detail="Phone already registered")
    return crud_patient.create_patient(db, patient)


@router.post("/register/doctor", response_model=DoctorResponseSchema)
def register_doctor(doctor: doctor_schemas.DoctorCreate, db: Session = Depends(get_db)):
    db_doctor = crud_doctor.get_doctor_by_phone(db, doctor.phone)
    if db_doctor:
        raise HTTPException(status_code=400, detail="Phone already registered")
    try:
        return crud_doctor.register_doctor(db, doctor)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))


@router.post("/login")
def login(login_data: LoginRequest, db: Session = Depends(get_db)):
    user = crud_patient.get_patient_by_phone(db, login_data.username) or \
        crud_doctor.get_doctor_by_phone(db, login_data.username)
    if not user or not verify_password(login_data.password, user.password):
        raise HTTPException(
            status_code=401, detail="Incorrect phone or password")
    user_type = "doctor" if isinstance(user, DoctorModel) else "patient"
    access_token = create_access_token(
        data={"sub": user.id, "type": user_type})
    return {"access_token": access_token, "token_type": "bearer", "user_type": user_type}
