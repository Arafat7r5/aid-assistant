from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..dependencies.auth import get_current_doctor, get_current_patient, get_current_user
from ..crud.crud_prescription import (
    create_prescription, approve_prescription, set_prescription_visibility,
    get_doctor_prescriptions, get_patient_prescriptions,
    get_patient_pending_prescriptions, get_patient_approved_prescriptions,
    get_public_prescriptions_for_doctor, get_prescription_by_id
)
from ..schemas.prescription import PrescriptionCreate, Prescription

router = APIRouter(prefix="/prescriptions", tags=["prescriptions"])


class VisibilityRequest(BaseModel):
    is_public: bool


@router.post("/", response_model=Prescription)
def create_new_prescription(prescription: PrescriptionCreate, db: Session = Depends(get_db), current_doctor=Depends(get_current_doctor)):
    try:
        return create_prescription(db, prescription, current_doctor.id)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.post("/{prescription_id}/approve", response_model=Prescription)
def approve(prescription_id: int, db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    result = approve_prescription(db, prescription_id, current_patient.id)
    if not result:
        raise HTTPException(status_code=404, detail="Prescription not found or already approved")
    return result


@router.post("/{prescription_id}/visibility", response_model=Prescription)
def set_visibility(prescription_id: int, body: VisibilityRequest, db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    result = set_prescription_visibility(db, prescription_id, body.is_public, current_patient.id)
    if not result:
        raise HTTPException(status_code=404, detail="Prescription not found or not yet approved")
    return result


@router.get("/doctor/history", response_model=List[Prescription])
def get_doctor_history(db: Session = Depends(get_db), current_doctor=Depends(get_current_doctor)):
    return get_doctor_prescriptions(db, current_doctor.id)


@router.get("/patient/pending", response_model=List[Prescription])
def get_patient_pending(db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    return get_patient_pending_prescriptions(db, current_patient.id)


@router.get("/patient/history", response_model=List[Prescription])
def get_patient_history(db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    return get_patient_approved_prescriptions(db, current_patient.id)


@router.get("/doctor/{doctor_id}/public", response_model=List[Prescription])
def get_doctor_public(doctor_id: int, db: Session = Depends(get_db)):
    return get_public_prescriptions_for_doctor(db, doctor_id)


@router.get("/doctor/{doctor_id}/my-prescriptions", response_model=List[Prescription])
def get_my_prescriptions_from_doctor(doctor_id: int, db: Session = Depends(get_db), current_patient=Depends(get_current_patient)):
    return get_patient_prescriptions(db, current_patient.id, doctor_id)


@router.get("/{prescription_id}", response_model=Prescription)
def get_prescription_detail(prescription_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    prescription = get_prescription_by_id(db, prescription_id)
    if not prescription:
        raise HTTPException(status_code=404, detail="Prescription not found")
    if prescription.patient_id != current_user.id and prescription.doctor_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this prescription")
    return prescription
