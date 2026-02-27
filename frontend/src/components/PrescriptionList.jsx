import React from "react";
import { Link } from "react-router-dom";

const PrescriptionList = ({ prescriptions, onApprove, onSetPublic }) => (
  <ul className="list-disc pl-5">
    {prescriptions.map((p) => (
      <li key={p.id} className="mb-4 p-4 bg-gray-100 rounded">
        <Link
          to={`/prescription/${p.id}`}
          className="text-blue-600 hover:underline"
        >
          Problems: {p.problems} - Approved: {p.is_approved ? "Yes" : "No"} -
          Public: {p.is_public ? "Yes" : "No"}
        </Link>
        {!p.is_approved && onApprove && (
          <button
            onClick={() => onApprove(p.id)}
            className="ml-2 bg-green-500 text-white px-2 py-1 rounded"
          >
            Approve
          </button>
        )}
        {p.is_approved && onSetPublic && (
          <button
            onClick={() => onSetPublic(p.id, !p.is_public)}
            className="ml-2 bg-yellow-500 text-white px-2 py-1 rounded"
          >
            {p.is_public ? "Make Private" : "Make Public"}
          </button>
        )}
      </li>
    ))}
  </ul>
);

export default PrescriptionList;
