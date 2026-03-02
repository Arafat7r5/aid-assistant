import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getDoctorProfile,
  getDoctorPublic,
  getMyPrescriptionsFromDoctor,
} from "../services/api";
import PrescriptionList from "../components/PrescriptionList.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const DoctorProfile = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn, userType } = useAuth();
  const [doctor, setDoctor] = useState(null);
  const [publicPres, setPublicPres] = useState([]);
  const [myPres, setMyPres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [docRes, pubRes] = await Promise.all([
          getDoctorProfile(doctorId),
          getDoctorPublic(doctorId),
        ]);
        setDoctor(docRes.data);
        setPublicPres(pubRes.data);

        if (isLoggedIn && userType === "patient") {
          try {
            const myRes = await getMyPrescriptionsFromDoctor(doctorId);
            setMyPres(myRes.data);
          } catch {
            // Patient may not have prescriptions from this doctor
          }
        }
      } catch (err) {
        setError(err.response?.data?.detail || "Failed to load doctor profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [doctorId, isLoggedIn, userType]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="text-slate-400 text-sm">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto">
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
    <div className="max-w-3xl mx-auto space-y-8">
      {doctor && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-indigo-600 font-bold text-lg">
                {doctor.name?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{doctor.name}</h1>
              <p className="text-sm text-slate-500">{doctor.phone}</p>
            </div>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Public Prescriptions</h2>
        {publicPres.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
            <p className="text-slate-400 text-sm">No public prescriptions.</p>
          </div>
        ) : (
          <PrescriptionList prescriptions={publicPres} />
        )}
      </div>

      {isLoggedIn && userType === "patient" && (
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">My Prescriptions from this Doctor</h2>
          {myPres.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
              <p className="text-slate-400 text-sm">No prescriptions from this doctor.</p>
            </div>
          ) : (
            <PrescriptionList prescriptions={myPres} />
          )}
        </div>
      )}
    </div>
  );
};

export default DoctorProfile;
