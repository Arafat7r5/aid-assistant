import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPrescriptionDetail } from "../services/api";

const PrescriptionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prescription, setPrescription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await getPrescriptionDetail(id);
        setPrescription(res.data);
      } catch (err) {
        if (err.response?.status === 401) {
          navigate("/login");
          return;
        }
        setError(err.response?.data?.detail || "Failed to load prescription.");
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-slate-400 text-sm">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-sm">
          {error}
        </div>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-sm text-indigo-600 font-medium hover:text-indigo-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="text-sm text-slate-500 hover:text-slate-700 mb-4 flex items-center gap-1"
      >
        <span>&larr;</span> Back
      </button>

      {prescription && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-slate-900">Prescription #{prescription.id}</h1>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    prescription.is_approved
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}
                >
                  {prescription.is_approved ? "Approved" : "Pending"}
                </span>
                {prescription.is_approved && (
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      prescription.is_public
                        ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                        : "bg-slate-50 text-slate-600 border border-slate-200"
                    }`}
                  >
                    {prescription.is_public ? "Public" : "Private"}
                  </span>
                )}
              </div>
            </div>
            {prescription.created_at && (
              <p className="text-xs text-slate-400 mt-1">
                Created {new Date(prescription.created_at).toLocaleDateString()} at{" "}
                {new Date(prescription.created_at).toLocaleTimeString()}
              </p>
            )}
          </div>

          <div className="divide-y divide-slate-100">
            <div className="p-6">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Problems</h3>
              <p className="text-sm text-slate-700 whitespace-pre-wrap">{prescription.problems}</p>
            </div>
            <div className="p-6">
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Medicines</h3>
              <p className="text-sm text-slate-700 whitespace-pre-wrap">{prescription.medicines}</p>
            </div>
            {prescription.tests && (
              <div className="p-6">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Tests</h3>
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{prescription.tests}</p>
              </div>
            )}
            {prescription.other_details && (
              <div className="p-6">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Other Details</h3>
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{prescription.other_details}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PrescriptionDetail;
