"use client";
import { useState } from "react";
import { Pencil, Trash2, X } from "lucide-react";

const initialServices = [
  { name: "Makeup Artistry", category: "Makeup", price: "₹2,500", duration: "2 hrs", status: "Active" },
  { name: "Bridal Makeup", category: "Makeup", price: "₹8,000", duration: "4 hrs", status: "Active" },
  { name: "Hair Styling", category: "Hair", price: "₹1,500", duration: "1 hr", status: "Active" },
  { name: "Nail Art", category: "Nails", price: "₹800", duration: "45 min", status: "Active" },
  { name: "Skin Therapy", category: "Skin", price: "₹3,000", duration: "1.5 hrs", status: "Draft" },
  { name: "Lash Extension", category: "Lashes", price: "₹2,000", duration: "1.5 hrs", status: "Active" },
];

const empty = { name: "", category: "", price: "", duration: "", status: "Active" };

export default function Services() {
  const [services, setServices] = useState(initialServices);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("All");

  function openAdd() { setForm(empty); setEditIndex(null); setShowModal(true); }
  function openEdit(i) { setForm({ ...services[i] }); setEditIndex(i); setShowModal(true); }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.category || !form.price || !form.duration) return;
    if (editIndex !== null) {
      setServices((prev) => prev.map((s, i) => i === editIndex ? form : s));
    } else {
      setServices((prev) => [form, ...prev]);
    }
    setShowModal(false);
  }

  const filtered = services.filter((s) => filter === "All" || s.status === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h2 className="text-3xl sm:text-4xl italic font-light text-pink-400">Services</h2>
          <p className="text-neutral-500 text-sm mt-2">Manage all salon and academy services.</p>
        </div>
        <button onClick={openAdd} className="w-fit bg-pink-400 text-black px-6 py-3 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
          + Add Service
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {["All", "Active", "Draft"].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`text-xs px-4 py-2 uppercase tracking-widest border transition ${
              filter === s
                ? "bg-pink-400 text-black border-pink-400"
                : "border-neutral-700 text-neutral-400 hover:border-pink-400 hover:text-pink-400"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="border border-neutral-800 divide-y divide-neutral-800">
        {filtered.length === 0 && (
          <p className="text-neutral-500 text-sm text-center py-10">No services found.</p>
        )}
        {filtered.map((s, i) => (
          <div key={s.name + i} className="flex items-center justify-between px-4 sm:px-6 py-4 gap-4">
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{s.name}</p>
              <p className="text-neutral-500 text-xs mt-0.5">{s.category} · {s.duration} · {s.price}</p>
            </div>
            <span className={`text-[10px] uppercase tracking-widest px-2 py-1 shrink-0 ${
              s.status === "Active" ? "bg-green-900/40 text-green-400" : "bg-neutral-800 text-neutral-400"
            }`}>
              {s.status}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => openEdit(services.indexOf(s))} className="text-neutral-500 hover:text-pink-400 transition">
                <Pencil size={14} />
              </button>
              <button onClick={() => setServices((prev) => prev.filter((_, idx) => idx !== services.indexOf(s)))} className="text-neutral-500 hover:text-red-400 transition">
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-[#0a0a0a] border border-neutral-800 w-full max-w-md p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg italic font-light text-pink-400">{editIndex !== null ? "Edit Service" : "Add Service"}</h3>
              <button onClick={() => setShowModal(false)} className="text-neutral-500 hover:text-white"><X size={18} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[["Service Name", "name", "text"], ["Category", "category", "text"], ["Price", "price", "text"], ["Duration", "duration", "text"]].map(([label, key, type]) => (
                <div key={key}>
                  <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-1">{label}</label>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white text-sm px-4 py-2 focus:outline-none focus:border-pink-400"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-1">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                  className="w-full bg-neutral-900 border border-neutral-800 text-white text-sm px-4 py-2 focus:outline-none focus:border-pink-400"
                >
                  <option>Active</option>
                  <option>Draft</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-pink-400 text-black py-2 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
                {editIndex !== null ? "Save Changes" : "Add Service"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
