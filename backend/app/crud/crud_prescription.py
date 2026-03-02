from sqlalchemy.orm import Session
from ..models.prescription import Prescription
from ..schemas.prescription import PrescriptionCreate
from .crud_patient import get_patient_by_phone


def create_prescription(db: Session, prescription: PrescriptionCreate, doctor_id: int):
    patient = get_patient_by_phone(db, prescription.patient_phone)
    if not patient:
        raise ValueError("Patient not found")
    db_prescription = Prescription(
        problems=prescription.problems,
        medicines=prescription.medicines,
        tests=prescription.tests,
        other_details=prescription.other_details,
        patient_id=patient.id,
        doctor_id=doctor_id
    )
    db.add(db_prescription)
    db.commit()
    db.refresh(db_prescription)
    return db_prescription


def approve_prescription(db: Session, prescription_id: int, patient_id: int):
    prescription = db.query(Prescription).filter(
        Prescription.id == prescription_id,
        Prescription.patient_id == patient_id,
        Prescription.is_approved == False
    ).first()
    if prescription:
        prescription.is_approved = True
        db.commit()
        db.refresh(prescription)
    return prescription


def set_prescription_visibility(db: Session, prescription_id: int, is_public: bool, patient_id: int):
    prescription = db.query(Prescription).filter(
        Prescription.id == prescription_id,
        Prescription.patient_id == patient_id,
        Prescription.is_approved == True
    ).first()
    if not prescription:
        return None
    prescription.is_public = is_public
    db.commit()
    db.refresh(prescription)
    return prescription


def get_doctor_prescriptions(db: Session, doctor_id: int):
    return db.query(Prescription).filter(
        Prescription.doctor_id == doctor_id
    ).order_by(Prescription.created_at.desc()).all()


def get_patient_pending_prescriptions(db: Session, patient_id: int):
    return db.query(Prescription).filter(
        Prescription.patient_id == patient_id,
        Prescription.is_approved == False
    ).order_by(Prescription.created_at.desc()).all()


def get_patient_approved_prescriptions(db: Session, patient_id: int):
    return db.query(Prescription).filter(
        Prescription.patient_id == patient_id,
        Prescription.is_approved == True
    ).order_by(Prescription.created_at.desc()).all()


def get_patient_prescriptions(db: Session, patient_id: int, doctor_id: int = None):
    query = db.query(Prescription).filter(
        Prescription.patient_id == patient_id)
    if doctor_id:
        query = query.filter(Prescription.doctor_id == doctor_id)
    return query.order_by(Prescription.created_at.desc()).all()


def get_public_prescriptions_for_doctor(db: Session, doctor_id: int):
    return db.query(Prescription).filter(
        Prescription.doctor_id == doctor_id,
        Prescription.is_public == True
    ).order_by(Prescription.created_at.desc()).all()


def get_prescription_by_id(db: Session, prescription_id: int):
    return db.query(Prescription).filter(Prescription.id == prescription_id).first()
