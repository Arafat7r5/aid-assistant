# Aid Assistant

A digital prescription platform for patients and doctors.

## Features

- User types: Patients and Doctors.
- Doctors create prescriptions with auto-fetch patient details by phone.
- Prescription approval and privacy (public/private) by patients.
- History for doctors and patients.
- Doctors register with pre-existing unique ID and PIN.
- Patients register normally (unique phone).

## Tech Stack

- Backend: FastAPI (API framework), SQLAlchemy (ORM), Alembic (migrations), PostgreSQL (DB).
- Frontend: React.js (UI), Axios (API calls), React Router (routing).

## Libraries Used

### Backend (requirements.txt):

- fastapi: For building APIs.
- uvicorn: Server for running FastAPI.
- sqlalchemy: Database ORM.
- alembic: Schema migrations.
- psycopg2-binary: PostgreSQL connector.
- pydantic: Data validation.
- passlib: Password hashing.
- python-jose: JWT authentication.
- python-multipart: Form data handling.

### Frontend (package.json dependencies):

- react, react-dom: Core React libraries.
- axios: For making API requests.
- react-router-dom: For client-side routing.
- Others from create-react-app: Testing and build tools.

## Setup

1. Set up PostgreSQL DB via pgAdmin.
2. Backend: `cd backend`, activate venv, `pip install -r requirements.txt`, set .env, run migrations, `uvicorn app.main:app --reload`.
3. Frontend: `cd frontend`, `npm install`, set .env, `npm start`.

## .env Files

- Backend .env: DATABASE_URL, SECRET_KEY.
- Frontend .env: REACT_APP_API_URL.

## Notes

- Pre-populate doctors table with unique_id and pin.
- Security: Use HTTPS in production, secure PINs.
