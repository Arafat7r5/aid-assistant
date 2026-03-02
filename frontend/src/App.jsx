import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Login from "./components/Login.jsx";
import RegisterPatient from "./components/RegisterPatient.jsx";
import RegisterDoctor from "./components/RegisterDoctor.jsx";
import DoctorDashboard from "./components/DoctorDashboard.jsx";
import PatientDashboard from "./components/PatientDashboard.jsx";
import DoctorProfile from "./pages/DoctorProfile.jsx";
import PatientProfile from "./pages/PatientProfile.jsx";
import PrescriptionDetail from "./pages/PrescriptionDetail.jsx";

const ProtectedRoute = ({ children, role }) => {
  const { isLoggedIn, userType } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" />;
  if (role && userType !== role) return <Navigate to="/" />;
  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register/patient" element={<RegisterPatient />} />
            <Route path="/register/doctor" element={<RegisterDoctor />} />
            <Route
              path="/dashboard/doctor"
              element={
                <ProtectedRoute role="doctor">
                  <DoctorDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/patient"
              element={
                <ProtectedRoute role="patient">
                  <PatientDashboard />
                </ProtectedRoute>
              }
            />
            <Route path="/profile/doctor/:doctorId" element={<DoctorProfile />} />
            <Route
              path="/profile/patient"
              element={
                <ProtectedRoute role="patient">
                  <PatientProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/prescription/:id"
              element={
                <ProtectedRoute>
                  <PrescriptionDetail />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
};

export default App;
