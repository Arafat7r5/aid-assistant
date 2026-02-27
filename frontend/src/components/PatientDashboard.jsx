import React, { useEffect, useState } from "react";
import PrescriptionList from "./PrescriptionList.jsx";
import {
  getPatientPending,
  getPatientHistory,
  approvePrescription,
  setVisibility,
} from "../services/api";

const PatientDashboard = () => {
  const [pending, setPending] = useState([]);
  const [history, setHistory] = useState([]);

  const fetchData = async () => {
    try {
      const pendRes = await getPatientPending();
      const histRes = await getPatientHistory();
      setPending(pendRes.data);
      setHistory(histRes.data);
    } catch (error) {
      alert("Failed to fetch prescriptions");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approvePrescription(id);
      fetchData();
    } catch (error) {
      alert("Failed to approve");
    }
  };

  const handleSetPublic = async (id, isPublic) => {
    try {
      await setVisibility(id, isPublic);
      fetchData();
    } catch (error) {
      alert("Failed to update visibility");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl mb-4">Patient Dashboard</h2>
      <h3 className="text-xl mb-2">Pending Prescriptions</h3>
      <PrescriptionList prescriptions={pending} onApprove={handleApprove} />
      <h3 className="text-xl mt-4 mb-2">Prescription History</h3>
      <PrescriptionList prescriptions={history} onSetPublic={handleSetPublic} />
    </div>
  );
};

export default PatientDashboard;
