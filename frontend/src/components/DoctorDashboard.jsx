import React, { useEffect, useState } from "react";
import PrescriptionForm from "./PrescriptionForm.jsx";
import PrescriptionList from "./PrescriptionList.jsx";
import { getDoctorHistory } from "../services/api";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const DoctorDashboard = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchHistory = async () => {
    try {
      setError("");
      const res = await getDoctorHistory();
      setHistory(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate("/login");
        return;
      }
      setError("Failed to fetch prescription history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-slate-400 text-sm">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Doctor Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Create and manage patient prescriptions</p>
      </div>

      {error && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <PrescriptionForm onCreate={fetchHistory} />

      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Prescription History</h2>
        {history.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
            <p className="text-slate-400 text-sm">No prescriptions yet. Create your first one above.</p>
          </div>
        ) : (
          <PrescriptionList prescriptions={history} />
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
