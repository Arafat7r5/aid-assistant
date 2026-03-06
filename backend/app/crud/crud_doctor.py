from sqlalchemy.orm import Session
from ..models.doctor import Doctor
from ..schemas.doctor import DoctorCreate
from .crud_user import create_user, get_password_hash


def get_doctor_by_unique_id_and_pin(db: Session, unique_id: str, pin: str):
    # Assuming pin is plain; hash if needed
    return db.query(Doctor).filter(Doctor.unique_id == unique_id, Doctor.pin == pin).first()


def register_doctor(db: Session, doctor: DoctorCreate):
    # Verify pre-existing unique_id and pin
    existing = get_doctor_by_unique_id_and_pin(
        db, doctor.unique_id, doctor.pin)
    if not existing:
        raise ValueError("Invalid unique ID or PIN")
    # Check if doctor has already registered
    if existing.password:
        raise ValueError("This doctor account has already been registered")
    # Update with name, phone, password
    existing.name = doctor.name
    existing.phone = doctor.phone
    existing.password = get_password_hash(doctor.password)
    existing.is_active = doctor.is_active
    db.commit()
    db.refresh(existing)
    return existing


def get_doctor_by_phone(db: Session, phone: str):
    return db.query(Doctor).filter(Doctor.phone == phone).first()


def get_doctor_by_id(db, id):
    return db.query(Doctor).filter(Doctor.id == id).first()
