import React from "react";
import { Link } from "react-router-dom";

const truncate = (text, max = 80) =>
  text && text.length > max ? text.slice(0, max) + "..." : text;

const PrescriptionList = ({ prescriptions, onApprove, onSetPublic }) => (
  <div className="space-y-3">
    {prescriptions.map((p) => (
      <div
        key={p.id}
        className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
      >
        <Link
          to={`/prescription/${p.id}`}
          className="block p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <p className="font-medium text-slate-900 truncate">{truncate(p.problems, 100)}</p>
              <p className="text-sm text-slate-500 mt-1 truncate">
                {truncate(p.medicines, 100)}
              </p>
            </div>
            <div className="flex-shrink-0">
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  p.is_approved
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                {p.is_approved ? "Approved" : "Pending"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
            {p.is_approved && (
              <span className={`flex items-center gap-1 ${p.is_public ? "text-indigo-500" : "text-slate-400"}`}>
                {p.is_public ? "Public" : "Private"}
              </span>
            )}
            {p.created_at && (
              <span>{new Date(p.created_at).toLocaleDateString()}</span>
            )}
          </div>
        </Link>

        {((!p.is_approved && onApprove) || (p.is_approved && onSetPublic)) && (
          <div className="px-4 pb-3 flex gap-2">
            {!p.is_approved && onApprove && (
              <button
                onClick={() => onApprove(p.id)}
                className="px-4 py-1.5 text-xs font-medium text-white bg-emerald-500 rounded-lg hover:bg-emerald-600 transition-colors"
              >
                Approve
              </button>
            )}
            {p.is_approved && onSetPublic && (
              <button
                onClick={() => onSetPublic(p.id, !p.is_public)}
                className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  p.is_public
                    ? "text-slate-600 bg-slate-100 hover:bg-slate-200"
                    : "text-indigo-600 bg-indigo-50 hover:bg-indigo-100"
                }`}
              >
                {p.is_public ? "Make Private" : "Make Public"}
              </button>
            )}
          </div>
        )}
      </div>
    ))}
  </div>
);

export default PrescriptionList;
