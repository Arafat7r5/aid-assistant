from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies.auth import get_current_doctor, get_current_patient
from ..crud.crud_prescription import create_prescription, approve_prescription, set_prescription_visibility, get_doctor_prescriptions, get_patient_prescriptions, get_public_prescriptions_for_doctor
from ..schemas.prescription import PrescriptionCreate, Prescription

router = APIRouter(prefix="/prescriptions", tags=["prescriptions"])


@router.post("/")
def create_new_prescription(prescription: PrescriptionCreate, db: Session = Depends(get_db), current_doctor=Depends(get_current_doctor)):
    return create_prescription(db, prescription, current_doctor.id)


@router.post("/{prescription_id}/approve")
def approve(prescription_id: int, db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    return approve_prescription(db, prescription_id, current_patient.id) or HTTPException(404, "Not found")


@router.post("/{prescription_id}/visibility")
def set_visibility(prescription_id: int, is_public: bool, db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    return set_prescription_visibility(db, prescription_id, is_public, current_patient.id) or HTTPException(404, "Not found")


@router.get("/doctor/history")
def get_doctor_history(db: Session = Depends(get_db), current_doctor=Depends(get_current_doctor)):
    return get_doctor_prescriptions(db, current_doctor.id)


@router.get("/patient/pending")
def get_patient_pending(db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    return [p for p in get_patient_prescriptions(db, current_patient.id) if not p.is_approved]


@router.get("/patient/history")
def get_patient_history(db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    return [p for p in get_patient_prescriptions(db, current_patient.id) if p.is_approved]


@router.get("/doctor/{doctor_id}/public")
# Patients can view public
def get_doctor_public(doctor_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_patient)):
    return get_public_prescriptions_for_doctor(db, doctor_id)


@router.get("/doctor/{doctor_id}/my-prescriptions")
def get_my_prescriptions_from_doctor(doctor_id: int, db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    return get_patient_prescriptions(db, current_patient.id, doctor_id)
