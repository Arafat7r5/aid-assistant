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

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await createPrescription(data);
      alert("Prescription created");
      if (onCreate) onCreate(response.data);
      setData({
        patient_phone: "",
        problems: "",
        medicines: "",
        tests: "",
        other_details: "",
      });
    } catch (error) {
      alert("Failed to create prescription");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto p-4 bg-white shadow-md rounded"
    >
      <input
        name="patient_phone"
        value={data.patient_phone}
        onChange={handleChange}
        placeholder="Patient Phone"
        className="w-full mb-2 p-2 border rounded"
      />
      <textarea
        name="problems"
        value={data.problems}
        onChange={handleChange}
        placeholder="Problems"
        className="w-full mb-2 p-2 border rounded"
      />
      <textarea
        name="medicines"
        value={data.medicines}
        onChange={handleChange}
        placeholder="Medicines"
        className="w-full mb-2 p-2 border rounded"
      />
      <textarea
        name="tests"
        value={data.tests}
        onChange={handleChange}
        placeholder="Tests"
        className="w-full mb-2 p-2 border rounded"
      />
      <textarea
        name="other_details"
        value={data.other_details}
        onChange={handleChange}
        placeholder="Other Details"
        className="w-full mb-2 p-2 border rounded"
      />
      <button
        type="submit"
        className="w-full bg-blue-500 text-white p-2 rounded"
      >
        Create Prescription
      </button>
    </form>
  );
};

export default PrescriptionForm;
