import { Trash2 } from "lucide-react";

export default function MessageCard({ msg, onReply, onDelete }) {
  return (
    <div className={`flex flex-col gap-3 px-4 sm:px-5 py-4 hover:bg-neutral-900 transition ${!msg.read ? "bg-neutral-900/40" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${!msg.read ? "bg-pink-400" : ""}`} />
          <div>
            <p className={`text-sm font-medium ${!msg.read ? "text-white" : "text-neutral-400"}`}>{msg.name}</p>
            <p className="text-xs text-neutral-500 mt-0.5">{msg.subject}</p>
          </div>
        </div>
        <span className="text-xs text-neutral-600 shrink-0">{msg.time}</span>
      </div>
      {msg.replies.length > 0 && (
        <div className="ml-5 space-y-2">
          {msg.replies.map((r, i) => (
            <div key={i} className="bg-pink-400/10 border border-pink-400/20 px-3 py-2 text-xs text-pink-300">
              <span className="text-pink-400 font-semibold uppercase tracking-widest text-[10px]">Admin · </span>{r.text}
              <span className="text-neutral-600 ml-2">{r.time}</span>
            </div>
          ))}
        </div>
      )}
      <div className="flex items-center gap-3 pl-5">
        <button onClick={() => onReply(msg)} className="text-xs border border-pink-400 text-pink-400 px-3 py-1 uppercase tracking-widest hover:bg-pink-400 hover:text-black transition">
          Reply
        </button>
        <button onClick={() => onDelete(msg.name)} className="text-neutral-600 hover:text-red-400 transition"><Trash2 size={14} /></button>
      </div>
    </div>
  );
}
