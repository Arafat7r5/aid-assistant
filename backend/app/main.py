from fastapi import FastAPI
from .routers import auth, prescription, doctor, patient

app = FastAPI(title="Aid Assistant")

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(prescription.router)
app.include_router(doctor.router)
app.include_router(patient.router)
