from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies.auth import get_current_doctor
# Add this to crud_doctor: def get_doctor_by_id(db, id): return db.query(Doctor).filter(Doctor.id == id).first()
from ..crud.crud_doctor import get_doctor_by_id

router = APIRouter(prefix="/doctors", tags=["doctors"])


@router.get("/{doctor_id}")
def get_doctor_profile(doctor_id: int, db: Session = Depends(get_db)):
    # Sanitize to show only necessary details
    return get_doctor_by_id(db, doctor_id)
