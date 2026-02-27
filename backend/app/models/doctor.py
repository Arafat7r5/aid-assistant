from sqlalchemy import Column, String
from .user import User
from sqlalchemy.orm import relationship


class Doctor(User):
    __tablename__ = "doctors"
    unique_id = Column(String, unique=True)  # Pre-existing unique string ID
    # Corresponding PIN (hashed or plain, depending on security)
    pin = Column(String)
    # Note: unique_id and pin are pre-populated in DB
    prescriptions = relationship("Prescription", back_populates="doctor")
