from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import auth, prescription, doctor, patient

app = FastAPI(title="Aid Assistant")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(prescription.router)
app.include_router(doctor.router)
app.include_router(patient.router)
