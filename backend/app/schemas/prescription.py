from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class PrescriptionCreate(BaseModel):
    patient_phone: str
    problems: str
    medicines: str
    tests: str
    other_details: str


class Prescription(BaseModel):
    id: int
    problems: str
    medicines: str
    tests: str
    other_details: str
    is_approved: bool
    is_public: bool
    patient_id: int
    doctor_id: int
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
