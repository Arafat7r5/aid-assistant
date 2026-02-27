from pydantic import BaseModel


class PrescriptionBase(BaseModel):
    problems: str
    medicines: str
    tests: str
    other_details: str
    patient_phone: str  # For fetching patient auto


class PrescriptionCreate(PrescriptionBase):
    pass


class Prescription(PrescriptionBase):
    id: int
    is_approved: bool
    is_public: bool
    patient_id: int
    doctor_id: int

    class Config:
        from_attributes = True
