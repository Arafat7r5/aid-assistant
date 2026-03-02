import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000"; // Vite uses VITE_ prefix

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerPatient = (data) =>
  api.post("/auth/register/patient", data);
export const registerDoctor = (data) => api.post("/auth/register/doctor", data);
export const login = (data) => api.post("/auth/login", data);
export const createPrescription = (data) => api.post("/prescriptions/", data);
export const approvePrescription = (id) =>
  api.post(`/prescriptions/${id}/approve`);
export const setVisibility = (id, isPublic) =>
  api.post(`/prescriptions/${id}/visibility`, { is_public: isPublic });
export const getDoctorHistory = () => api.get("/prescriptions/doctor/history");
export const getPatientPending = () =>
  api.get("/prescriptions/patient/pending");
export const getPatientHistory = () =>
  api.get("/prescriptions/patient/history");
export const getDoctorPublic = (doctorId) =>
  api.get(`/prescriptions/doctor/${doctorId}/public`);
export const getMyPrescriptionsFromDoctor = (doctorId) =>
  api.get(`/prescriptions/doctor/${doctorId}/my-prescriptions`);
export const getDoctorProfile = (doctorId) => api.get(`/doctors/${doctorId}`);
export const getMyProfile = () => api.get("/patients/me");
export const getMyDoctorProfile = () => api.get("/doctors/me");
export const getPrescriptionDetail = (id) => api.get(`/prescriptions/${id}`); // New for detail view
