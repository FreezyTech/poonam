import Image from "next/image";
import { Users, Clock, Trash2 } from "lucide-react";

export default function CourseCard({ course, onEdit, onDelete }) {
  return (
    <div className="bg-[#050505] border border-neutral-800 group hover:border-pink-400 transition overflow-hidden">
      <div className="relative h-36 sm:h-44">
        {course.image.startsWith("blob:") ? (
          <img src={course.image} alt={course.title} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition" />
        ) : (
          <Image src={course.image} alt={course.title} fill className="object-cover grayscale-[20%] group-hover:grayscale-0 transition" />
        )}
        <span className={`absolute top-3 right-3 text-xs px-3 py-1 uppercase tracking-widest font-semibold
          ${course.status === "Active" ? "bg-pink-400 text-black" : "bg-neutral-700 text-neutral-300"}`}>
          {course.status}
        </span>
      </div>
      <div className="p-5 space-y-3">
        <h3 className="text-base font-semibold text-white">{course.title}</h3>
        {course.description && <p className="text-xs text-neutral-500 leading-relaxed">{course.description}</p>}
        <div className="flex items-center justify-between text-xs text-neutral-500">
          <span className="flex items-center gap-1"><Users size={12} /> {course.students} students</span>
          <span className="flex items-center gap-1"><Clock size={12} /> {course.duration}</span>
        </div>
        <div className="flex gap-2 pt-1">
          <button onClick={() => onEdit(course)} className="flex-1 border border-pink-400 text-pink-400 py-2 text-xs uppercase tracking-widest hover:bg-pink-400 hover:text-black transition">
            Edit
          </button>
          <button onClick={() => onDelete(course.title)} className="border border-neutral-700 text-neutral-500 px-3 py-2 hover:border-red-500 hover:text-red-400 transition">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
