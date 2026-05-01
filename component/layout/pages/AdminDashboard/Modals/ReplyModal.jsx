import { Send } from "lucide-react";

export default function ReplyModal({ replyTo, setReplyTo, replyText, setReplyText, onSend }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 sm:p-4">
      <div className="bg-[#050505] border border-neutral-800 w-full max-w-md p-5 sm:p-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl italic font-light text-pink-400">Reply to {replyTo.name}</h3>
            <p className="text-xs text-neutral-500 mt-1">{replyTo.subject}</p>
          </div>
          <button onClick={() => setReplyTo(null)} className="text-neutral-500 hover:text-white transition text-xl leading-none">&times;</button>
        </div>
        {replyTo.replies.length > 0 && (
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {replyTo.replies.map((r, i) => (
              <div key={i} className="bg-pink-400/10 border border-pink-400/20 px-3 py-2 text-xs text-pink-300">
                <span className="text-pink-400 font-semibold uppercase tracking-widest text-[10px]">Admin · </span>{r.text}
                <span className="text-neutral-600 ml-2">{r.time}</span>
              </div>
            ))}
          </div>
        )}
        <div className="space-y-1">
          <label className="text-xs uppercase tracking-widest text-neutral-500">Your Reply</label>
          <textarea rows={4} value={replyText} onChange={(e) => setReplyText(e.target.value)} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400 resize-none" placeholder="Type your reply..." />
        </div>
        <div className="flex gap-3">
          <button onClick={onSend} className="flex-1 bg-pink-400 text-black py-2.5 text-xs uppercase tracking-widest hover:bg-pink-500 transition flex items-center justify-center gap-2">
            <Send size={13} /> Send Reply
          </button>
          <button onClick={() => setReplyTo(null)} className="flex-1 border border-neutral-700 text-neutral-400 py-2.5 text-xs uppercase tracking-widest hover:border-neutral-500 transition">Close</button>
        </div>
      </div>
    </div>
  );
}
