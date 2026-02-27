from sqlalchemy import Column, String
from .user import User
from sqlalchemy.orm import relationship


class Patient(User):
    __tablename__ = "patients"
    # Additional patient-specific fields if needed
    prescriptions = relationship("Prescription", back_populates="patient")
