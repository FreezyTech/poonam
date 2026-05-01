export default function AddStudentModal({ newStudent, setNewStudent, onSubmit, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 sm:p-4">
      <div className="bg-[#050505] border border-neutral-800 w-full max-w-md p-5 sm:p-8 space-y-4 sm:space-y-6 overflow-y-auto max-h-[90vh]">
        <div className="flex items-center justify-between">
          <h3 className="text-xl italic font-light text-pink-400">Add New Student</h3>
          <button onClick={onClose} className="text-neutral-500 hover:text-white transition text-xl leading-none">&times;</button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Name</label>
            <input required value={newStudent.name} onChange={(e) => setNewStudent((p) => ({ ...p, name: e.target.value }))} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400" placeholder="Student name" />
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Course</label>
            <input required value={newStudent.course} onChange={(e) => setNewStudent((p) => ({ ...p, course: e.target.value }))} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400" placeholder="Course name" />
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Joined</label>
            <input required value={newStudent.joined} onChange={(e) => setNewStudent((p) => ({ ...p, joined: e.target.value }))} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400" placeholder="e.g. Jan 2025" />
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Status</label>
            <select value={newStudent.status} onChange={(e) => setNewStudent((p) => ({ ...p, status: e.target.value }))} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400">
              <option>Active</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex-1 bg-pink-400 text-black py-2.5 text-xs uppercase tracking-widest hover:bg-pink-500 transition">Add Student</button>
            <button type="button" onClick={onClose} className="flex-1 border border-neutral-700 text-neutral-400 py-2.5 text-xs uppercase tracking-widest hover:border-neutral-500 transition">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
