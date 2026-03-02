import React, { useState } from "react";
import { createPrescription } from "../services/api";

const PrescriptionForm = ({ onCreate }) => {
  const [data, setData] = useState({
    patient_phone: "",
    problems: "",
    medicines: "",
    tests: "",
    other_details: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await createPrescription(data);
      setSuccess("Prescription created successfully.");
      setData({
        patient_phone: "",
        problems: "",
        medicines: "",
        tests: "",
        other_details: "",
      });
      if (onCreate) onCreate();
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(detail || "Failed to create prescription.");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">New Prescription</h3>

      {error && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-sm">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg text-sm">
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Patient Phone</label>
          <input
            name="patient_phone"
            value={data.patient_phone}
            onChange={handleChange}
            placeholder="Enter patient's phone number"
            required
            className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Problems</label>
          <textarea
            name="problems"
            value={data.problems}
            onChange={handleChange}
            placeholder="Describe the patient's problems"
            required
            rows={3}
            className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow resize-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Medicines</label>
          <textarea
            name="medicines"
            value={data.medicines}
            onChange={handleChange}
            placeholder="Prescribed medicines with dosage"
            required
            rows={3}
            className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow resize-none"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tests</label>
            <textarea
              name="tests"
              value={data.tests}
              onChange={handleChange}
              placeholder="Tests to take (optional)"
              rows={2}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow resize-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Other Details</label>
            <textarea
              name="other_details"
              value={data.other_details}
              onChange={handleChange}
              placeholder="Additional notes (optional)"
              rows={2}
              className="w-full px-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow resize-none"
            />
          </div>
        </div>
        <button
          type="submit"
          className="w-full py-2.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Create Prescription
        </button>
      </form>
    </div>
  );
};

export default PrescriptionForm;
