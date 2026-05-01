import { Trash2 } from "lucide-react";

export default function StudentRow({ student, actions, onDelete }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 hover:bg-neutral-900 transition">
      <div>
        <p className="text-sm text-white font-medium">{student.name}</p>
        <p className="text-xs text-neutral-500 mt-1">{student.course} · Joined {student.joined}</p>
      </div>
      <div className="flex items-center gap-3">
        <span className={`text-xs px-3 py-1 uppercase tracking-widest w-fit
          ${student.status === "Active" ? "bg-green-500/10 text-green-400 border border-green-500/30"
            : student.status === "Completed" ? "bg-pink-400/10 text-pink-400 border border-pink-400/30"
            : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/30"}`}>
          {student.status}
        </span>
        {actions && (
          <button onClick={() => onDelete(student.name)} className="text-neutral-600 hover:text-red-400 transition">
            <Trash2 size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
