// Implement as needed, e.g., fetch by ID
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPrescriptionDetail } from "../services/api";

const PrescriptionDetail = () => {
  const { id } = useParams();
  const [prescription, setPrescription] = useState({});

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await getPrescriptionDetail(id);
        setPrescription(res.data);
      } catch (error) {
        alert("Failed to load prescription");
      }
    };
    fetchDetail();
  }, [id]);

  return (
    <div className="p-4 max-w-lg mx-auto bg-white shadow-md rounded">
      <h2 className="text-2xl mb-4">Prescription Details</h2>
      <p>
        <strong>Problems:</strong> {prescription.problems}
      </p>
      <p>
        <strong>Medicines:</strong> {prescription.medicines}
      </p>
      <p>
        <strong>Tests:</strong> {prescription.tests}
      </p>
      <p>
        <strong>Other Details:</strong> {prescription.other_details}
      </p>
      <p>
        <strong>Approved:</strong> {prescription.is_approved ? "Yes" : "No"}
      </p>
      <p>
        <strong>Public:</strong> {prescription.is_public ? "Yes" : "No"}
      </p>
    </div>
  );
};

export default PrescriptionDetail;
