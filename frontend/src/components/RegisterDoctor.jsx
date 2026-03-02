import React, { useState } from "react";
import { registerDoctor } from "../services/api";
import { useNavigate, Link } from "react-router-dom";

const RegisterDoctor = () => {
  const [data, setData] = useState({
    name: "",
    phone: "",
    unique_id: "",
    pin: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await registerDoctor(data);
      navigate("/login", { state: { message: "Registered successfully. Please login." } });
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(detail || "Registration failed. Please check your ID and PIN.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[70vh]">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900">Create Doctor Account</h2>
            <p className="text-sm text-slate-500 mt-1">Use your pre-assigned ID and PIN to register</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input
                name="name"
                value={data.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
              <input
                name="phone"
                value={data.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Unique ID</label>
                <input
                  name="unique_id"
                  value={data.unique_id}
                  onChange={handleChange}
                  placeholder="Your assigned ID"
                  required
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">PIN</label>
                <input
                  name="pin"
                  value={data.pin}
                  onChange={handleChange}
                  placeholder="Your assigned PIN"
                  required
                  className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input
                name="password"
                type="password"
                value={data.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
                className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Create Account
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-medium hover:text-indigo-700">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterDoctor;
