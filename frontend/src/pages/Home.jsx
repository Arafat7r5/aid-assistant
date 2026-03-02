import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Home = () => {
  const { isLoggedIn, userType } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="text-center max-w-2xl">
        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <span className="text-white font-bold text-2xl">A</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
          Aid Assistant
        </h1>
        <p className="text-lg text-slate-500 mb-8 max-w-md mx-auto">
          A secure platform connecting doctors and patients for digital prescription management.
        </p>

        {isLoggedIn ? (
          <Link
            to={userType === "doctor" ? "/dashboard/doctor" : "/dashboard/patient"}
            className="inline-flex px-6 py-3 text-base font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Go to Dashboard
          </Link>
        ) : (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/register/patient"
              className="w-full sm:w-auto px-6 py-3 text-base font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors text-center"
            >
              Register as Patient
            </Link>
            <Link
              to="/register/doctor"
              className="w-full sm:w-auto px-6 py-3 text-base font-medium text-indigo-600 bg-white border-2 border-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors text-center"
            >
              Register as Doctor
            </Link>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 w-full max-w-3xl">
        <div className="text-center p-6">
          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <span className="text-indigo-600 font-bold">Rx</span>
          </div>
          <h3 className="font-semibold text-slate-900 mb-1">Digital Prescriptions</h3>
          <p className="text-sm text-slate-500">Create and manage prescriptions digitally with ease.</p>
        </div>
        <div className="text-center p-6">
          <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <span className="text-emerald-600 font-bold">OK</span>
          </div>
          <h3 className="font-semibold text-slate-900 mb-1">Patient Approval</h3>
          <p className="text-sm text-slate-500">Patients review and approve prescriptions before they go live.</p>
        </div>
        <div className="text-center p-6">
          <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <span className="text-amber-600 font-bold">V</span>
          </div>
          <h3 className="font-semibold text-slate-900 mb-1">Visibility Control</h3>
          <p className="text-sm text-slate-500">Choose which prescriptions to share publicly or keep private.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
