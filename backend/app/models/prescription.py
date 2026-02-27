from sqlalchemy import Column, Integer, String, ForeignKey, Boolean, Text
from sqlalchemy.orm import relationship
from ..database import Base


class Prescription(Base):
    __tablename__ = "prescriptions"
    id = Column(Integer, primary_key=True, index=True)
    problems = Column(Text)  # Kinds of problems
    medicines = Column(Text)  # Prescribed medicines with details
    tests = Column(Text)  # Tests to take
    other_details = Column(Text)  # Other necessary details
    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))
    is_approved = Column(Boolean, default=False)
    # Patient marks as public/private
    is_public = Column(Boolean, default=False)

    patient = relationship("Patient", back_populates="prescriptions")
    doctor = relationship("Doctor", back_populates="prescriptions")

# Add back_populates to Patient and Doctor models (edit them)
# In patient.py, add: prescriptions = relationship("Prescription", back_populates="patient")
# In doctor.py, add: prescriptions = relationship("Prescription", back_populates="doctor")
