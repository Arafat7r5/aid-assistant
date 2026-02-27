import React, { useEffect, useState } from "react";
import PrescriptionForm from "./PrescriptionForm.jsx";
import PrescriptionList from "./PrescriptionList.jsx";
import { getDoctorHistory } from "../services/api";

const DoctorDashboard = () => {
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    try {
      const res = await getDoctorHistory();
      setHistory(res.data);
    } catch (error) {
      alert("Failed to fetch history");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-2xl mb-4">Doctor Dashboard</h2>
      <PrescriptionForm onCreate={fetchHistory} />
      <h3 className="text-xl mt-4 mb-2">Prescription History</h3>
      <PrescriptionList prescriptions={history} />
    </div>
  );
};

export default DoctorDashboard;
