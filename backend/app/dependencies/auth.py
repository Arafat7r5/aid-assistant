from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import JWTError, jwt
from sqlalchemy.orm import Session
from ..database import get_db
from ..core.config import settings
from ..models.doctor import Doctor
from ..models.patient import Patient
from ..schemas.user import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")


def get_current_user(db: Session = Depends(get_db), token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY,
                             algorithms=[settings.ALGORITHM])
        user_id: int = payload.get("sub")
        user_type: str = payload.get("type")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    if user_type == "doctor":
        user = db.query(Doctor).filter(Doctor.id == user_id).first()
    else:
        user = db.query(Patient).filter(Patient.id == user_id).first()
    if user is None:
        raise credentials_exception
    return user


def get_current_doctor(current_user: User = Depends(get_current_user)):
    if not isinstance(current_user, Doctor):
        raise HTTPException(status_code=400, detail="Not a doctor")
    return current_user


def get_current_patient(current_user: User = Depends(get_current_user)):
    if not isinstance(current_user, Patient):
        raise HTTPException(status_code=400, detail="Not a patient")
    return current_user
