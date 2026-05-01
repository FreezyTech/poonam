"use client";
import { useRef } from "react";
import Image from "next/image";
import { Eye, Trash2 } from "lucide-react";
import { galleryCategories } from "../data/adminData";

export default function GallerySection({ galleryList, setGalleryList, uploadCategory, setUploadCategory, galleryFilter, setGalleryFilter }) {
  const inputRef = useRef(null);
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
        <div>
          <h2 className="text-3xl sm:text-4xl italic font-light text-pink-400">Gallery</h2>
          <p className="text-neutral-500 text-sm mt-2">Manage your academy's photo gallery.</p>
        </div>
        <div className="flex items-center gap-2">
          <select value={uploadCategory} onChange={(e) => setUploadCategory(e.target.value)} className="bg-black border border-neutral-700 px-3 py-3 text-xs text-white focus:outline-none focus:border-pink-400 uppercase tracking-widest">
            {galleryCategories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <button onClick={() => inputRef.current.click()} className="w-fit bg-pink-400 text-black px-6 py-3 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
            + Upload Image
          </button>
        </div>
        <input ref={inputRef} type="file" accept="image/*" multiple className="hidden"
          onChange={(e) => {
            const files = Array.from(e.target.files);
            const newItems = files.map((f) => ({ src: URL.createObjectURL(f), category: uploadCategory }));
            setGalleryList((prev) => [...prev, ...newItems]);
            e.target.value = "";
          }}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        {["All", ...galleryCategories].map((cat) => (
          <button key={cat} onClick={() => setGalleryFilter(cat)}
            className={`px-4 py-1.5 text-xs uppercase tracking-widest border transition ${galleryFilter === cat ? "bg-pink-400 text-black border-pink-400" : "border-neutral-700 text-neutral-400 hover:border-pink-400 hover:text-pink-400"}`}>
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {galleryList
          .filter((item) => galleryFilter === "All" || item.category === galleryFilter)
          .map((item, i) => (
            <div key={item.src + i} className="relative h-36 sm:h-48 group overflow-hidden border border-neutral-800 hover:border-pink-400 transition">
              <Image src={item.src} alt={item.category} fill className="object-cover grayscale-[20%] group-hover:grayscale-0 transition" />
              <span className="absolute top-2 left-2 bg-black/70 text-pink-400 text-[10px] uppercase tracking-widest px-2 py-0.5 border border-pink-400/30">
                {item.category}
              </span>
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-3">
                <button className="text-white hover:text-pink-400 transition"><Eye size={18} /></button>
                <button onClick={() => setGalleryList((prev) => prev.filter((s) => s.src !== item.src))} className="text-white hover:text-red-400 transition"><Trash2 size={18} /></button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
