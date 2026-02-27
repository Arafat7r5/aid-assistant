from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..dependencies.auth import get_current_patient
from ..crud.crud_patient import get_patient_by_id  # Add similar to crud_patient

router = APIRouter(prefix="/patients", tags=["patients"])


@router.get("/me")
def get_my_profile(current_patient=Depends(get_current_patient)):
    return current_patient
