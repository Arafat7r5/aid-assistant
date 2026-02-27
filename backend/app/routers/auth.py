from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from jose import jwt
from datetime import datetime, timedelta, timezone
from ..database import get_db
from ..core.config import settings
from ..crud import crud_patient, crud_doctor
from ..schemas import patient as patient_schemas, doctor as doctor_schemas
from ..crud.crud_user import verify_password

router = APIRouter()


def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + \
        timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)


@router.post("/register/patient")
def register_patient(patient: patient_schemas.PatientCreate, db: Session = Depends(get_db)):
    db_patient = crud_patient.get_patient_by_phone(db, patient.phone)
    if db_patient:
        raise HTTPException(status_code=400, detail="Phone already registered")
    return crud_patient.create_patient(db, patient)


@router.post("/register/doctor")
def register_doctor(doctor: doctor_schemas.DoctorCreate, db: Session = Depends(get_db)):
    return crud_doctor.register_doctor(db, doctor)


@router.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    # Check if doctor or patient
    user = crud_patient.get_patient_by_phone(db, form_data.username) or crud_doctor.get_doctor_by_phone(
        # Note: Add get_doctor_by_phone to crud_doctor similar to patient
        db, form_data.username)
    if not user or not verify_password(form_data.password, user.password):
        raise HTTPException(
            status_code=401, detail="Incorrect phone or password")
    user_type = "doctor" if isinstance(
        user, doctor_schemas.Doctor) else "patient"
    access_token = create_access_token(
        data={"sub": user.id, "type": user_type})
    return {"access_token": access_token, "token_type": "bearer"}
