import { useState } from "react";
import { CheckCircle, Trash2 } from "lucide-react";

export default function AppointmentRow({ apt, actions, onConfirm, onReject, onDelete }) {
  const [showActions, setShowActions] = useState(false);
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 hover:bg-neutral-900 transition">
      <div>
        <p className="text-sm text-white font-medium">{apt.name}</p>
        <p className="text-xs text-neutral-500 mt-1">{apt.service} · {apt.date} · {apt.time}</p>
      </div>
      <div className="flex items-center gap-3">
        {actions && apt.status === "Pending" ? (
          <button
            onClick={() => setShowActions(p => !p)}
            className="text-xs px-3 py-1 uppercase tracking-widest w-fit bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-500/20 transition cursor-pointer"
          >
            {apt.status}
          </button>
        ) : (
          <span className={`text-xs px-3 py-1 uppercase tracking-widest w-fit
            ${apt.status === "Confirmed" ? "bg-green-500/10 text-green-400 border border-green-500/30"
              : "bg-red-500/10 text-red-400 border border-red-500/30"}`}>
            {apt.status}
          </span>
        )}
        {actions && apt.status === "Pending" && showActions && (
          <>
            <button onClick={() => onConfirm(apt.name)} className="text-xs border border-green-500/50 text-green-400 px-3 py-1 uppercase tracking-widest hover:bg-green-500/10 transition flex items-center gap-1">
              <CheckCircle size={12} /> Confirm
            </button>
            <button onClick={() => onReject(apt.name)} className="text-xs border border-red-500/50 text-red-400 px-3 py-1 uppercase tracking-widest hover:bg-red-500/10 transition flex items-center gap-1">
              <Trash2 size={12} /> Reject
            </button>
          </>
        )}
        {actions && (
          <button onClick={() => onDelete(apt.name)} className="text-neutral-600 hover:text-red-400 transition">
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
