import React, { useEffect, useState } from "react";
import PrescriptionList from "./PrescriptionList.jsx";
import {
  getPatientPending,
  getPatientHistory,
  approvePrescription,
  setVisibility,
} from "../services/api";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const PatientDashboard = () => {
  const [pending, setPending] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      setError("");
      const [pendRes, histRes] = await Promise.all([
        getPatientPending(),
        getPatientHistory(),
      ]);
      setPending(pendRes.data);
      setHistory(histRes.data);
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate("/login");
        return;
      }
      setError("Failed to fetch prescriptions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approvePrescription(id);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to approve prescription.");
    }
  };

  const handleSetPublic = async (id, isPublic) => {
    try {
      await setVisibility(id, isPublic);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to update visibility.");
    }
  };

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
        <h1 className="text-2xl font-bold text-slate-900">Patient Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Review and manage your prescriptions</p>
      </div>

      {error && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Pending Approval</h2>
          {pending.length > 0 && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
              {pending.length} pending
            </span>
          )}
        </div>
        {pending.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
            <p className="text-slate-400 text-sm">No prescriptions waiting for approval.</p>
          </div>
        ) : (
          <PrescriptionList prescriptions={pending} onApprove={handleApprove} />
        )}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Approved Prescriptions</h2>
        {history.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
            <p className="text-slate-400 text-sm">No approved prescriptions yet.</p>
          </div>
        ) : (
          <PrescriptionList prescriptions={history} onSetPublic={handleSetPublic} />
        )}
      </div>
    </div>
  );
};

export default PatientDashboard;
