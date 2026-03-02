from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies.auth import get_current_doctor
from ..schemas.doctor import Doctor as DoctorSchema
from ..crud.crud_doctor import get_doctor_by_id

router = APIRouter(prefix="/doctors", tags=["doctors"])


@router.get("/me", response_model=DoctorSchema)
def get_my_doctor_profile(current_doctor=Depends(get_current_doctor)):
    return current_doctor


@router.get("/{doctor_id}", response_model=DoctorSchema)
def get_doctor_profile(doctor_id: int, db: Session = Depends(get_db)):
    doctor = get_doctor_by_id(db, doctor_id)
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return doctor
