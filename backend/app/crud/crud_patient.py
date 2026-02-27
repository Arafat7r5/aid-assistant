from sqlalchemy.orm import Session
from ..models.patient import Patient
from ..schemas.patient import PatientCreate
from .crud_user import create_user


def create_patient(db: Session, patient: PatientCreate):
    return create_user(db, patient, Patient)


def get_patient_by_phone(db: Session, phone: str):
    return db.query(Patient).filter(Patient.phone == phone).first()


def get_patient_by_id(db, id):
    return db.query(Patient).filter(Patient.id == id).first()
