from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies.auth import get_current_patient
from ..schemas.patient import Patient as PatientSchema
from ..crud.crud_patient import get_patient_by_id

router = APIRouter(prefix="/patients", tags=["patients"])


@router.get("/me", response_model=PatientSchema)
def get_my_profile(current_patient=Depends(get_current_patient)):
    return current_patient
