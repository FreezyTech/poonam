"use client";
import { useRef } from "react";
import Image from "next/image";

export default function EditCourseModal({ editCourse, setEditCourse, onSubmit, onClose }) {
  const imgRef = useRef(null);
  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 sm:p-4">
      <div className="bg-[#050505] border border-neutral-800 w-full max-w-md p-5 sm:p-8 space-y-4 sm:space-y-6 overflow-y-auto max-h-[90vh]">
        <div className="flex items-center justify-between">
          <h3 className="text-xl italic font-light text-pink-400">Edit Course</h3>
          <button onClick={onClose} className="text-neutral-500 hover:text-white transition text-xl leading-none">&times;</button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Title</label>
            <input required value={editCourse.title} onChange={(e) => setEditCourse((p) => ({ ...p, title: e.target.value }))} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400" />
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Course Image</label>
            <div className="flex flex-col gap-2">
              {editCourse.image && (
                <div className="relative h-32 w-full border border-neutral-700 overflow-hidden">
                  <Image src={editCourse.image} alt="preview" fill className="object-cover" />
                </div>
              )}
              <button type="button" onClick={() => imgRef.current.click()} className="w-full border border-neutral-700 text-neutral-400 py-2.5 text-xs uppercase tracking-widest hover:border-pink-400 hover:text-pink-400 transition">
                Change Image
              </button>
              <input ref={imgRef} type="file" accept="image/*" className="hidden"
                onChange={(e) => { const f = e.target.files[0]; if (f) setEditCourse((p) => ({ ...p, image: URL.createObjectURL(f) })); }}
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Description</label>
            <textarea value={editCourse.description || ""} onChange={(e) => setEditCourse((p) => ({ ...p, description: e.target.value }))} rows={3} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400 resize-none" placeholder="Short course description" />
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Duration</label>
            <input required value={editCourse.duration} onChange={(e) => setEditCourse((p) => ({ ...p, duration: e.target.value }))} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400" />
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Students</label>
            <input type="number" min="0" value={editCourse.students} onChange={(e) => setEditCourse((p) => ({ ...p, students: Number(e.target.value) }))} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400" />
          </div>
          <div className="space-y-1">
            <label className="text-xs uppercase tracking-widest text-neutral-500">Status</label>
            <select value={editCourse.status} onChange={(e) => setEditCourse((p) => ({ ...p, status: e.target.value }))} className="w-full bg-black border border-neutral-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-pink-400">
              <option>Active</option>
              <option>Draft</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" className="flex-1 bg-pink-400 text-black py-2.5 text-xs uppercase tracking-widest hover:bg-pink-500 transition">Save Changes</button>
            <button type="button" onClick={onClose} className="flex-1 border border-neutral-700 text-neutral-400 py-2.5 text-xs uppercase tracking-widest hover:border-neutral-500 transition">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
