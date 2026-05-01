"use client";
import { useState } from "react";
const services = [
  "Hair Cut & Styling", "Hair Color & Highlights", "Bridal Makeup",
  "Party Makeup", "Facial & Skin Care", "Manicure & Pedicure",
  "Nail Art", "Eyebrow Threading & Waxing",
];
const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM",
];
export default function Appointment() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", service: "", date: "", time: "", notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", service: "", date: "", time: "", notes: "" });
  };
  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const inputClass =
    "w-full bg-[#111] border border-[#c2185b]/20 rounded-xl px-4 py-3 text-gray-300 text-sm placeholder-gray-600 focus:outline-none focus:border-[#c2185b]/60 transition";
  return (
    <div className="w-full min-h-screen bg-[#050505] flex items-center justify-center p-6">
      <div className="max-w-4xl w-full bg-[#0d0d0d] rounded-[30px] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="text-center py-14 px-6 border-b border-[#c2185b]/20">
          <p className="text-[#c2185b] text-xs tracking-[0.3em] uppercase mb-2">Book Your Session</p>
          <h1 className="text-5xl text-[#c2185b] font-[cursive]">Appointment ♥</h1>
          <p className="text-gray-400 text-sm mt-4 max-w-xl mx-auto">
            Reserve your spot at Poonam Beauty Academy. We'll confirm your booking within 24 hours.
          </p>
        </div>
        {/* Info Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-10 py-8 border-b border-[#c2185b]/20">
          {[
            { icon: "📍", label: "Location", value: "New Baneshwor, Kathmandu" },
            { icon: "📞", label: "Call Us", value: "+977-9705595555", href: "tel:+9779705595555" },
            { icon: "🕐", label: "Hours", value: "Mon–Sat: 9 AM – 7 PM" },
          ].map((item) => (
            <div key={item.label} className="bg-[#111] rounded-2xl border border-[#c2185b]/20 p-5 flex items-start gap-3 hover:border-[#c2185b]/50 transition-all duration-300">
              <span className="text-xl">{item.icon}</span>
              <div>
                <p className="text-[#c2185b] text-xs tracking-widest uppercase mb-1">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="text-gray-300 text-sm hover:text-[#c2185b] transition">{item.value}</a>
                ) : (
                  <p className="text-gray-300 text-sm">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        {/* Form */}
        <div className="px-10 py-10">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="text-6xl mb-5">💅</span>
              <p className="text-[#c2185b] text-2xl font-semibold">Appointment Booked!</p>
              <p className="text-gray-400 text-sm mt-3 max-w-sm">
                Thank you! We'll confirm your appointment shortly via phone or email.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-8 text-xs text-[#c2185b] border border-[#c2185b]/40 px-6 py-2 rounded-full hover:bg-[#c2185b]/10 transition"
              >
                Book Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="text-xl text-[#c2185b] font-semibold mb-2">Your Details</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <input type="text" placeholder="Full Name" required value={form.name} onChange={set("name")} className={inputClass} />
                <input type="email" placeholder="Email Address" required value={form.email} onChange={set("email")} className={inputClass} />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <input type="tel" placeholder="Phone Number" required value={form.phone} onChange={set("phone")} className={inputClass} />
                <select required value={form.service} onChange={set("service")} className={`${inputClass} ${!form.service ? "text-gray-600" : ""}`}>
                  <option value="" disabled>Select Service</option>
                  {services.map((s) => <option key={s} value={s} className="text-gray-300 bg-[#111]">{s}</option>)}
                </select>
              </div>
              <h2 className="text-xl text-[#c2185b] font-semibold pt-2">Preferred Schedule</h2>
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={set("date")}
                  min={new Date().toISOString().split("T")[0]}
                  className={`${inputClass} [color-scheme:dark]`}
                />
                <select required value={form.time} onChange={set("time")} className={`${inputClass} ${!form.time ? "text-gray-600" : ""}`}>
                  <option value="" disabled>Select Time Slot</option>
                  {timeSlots.map((t) => <option key={t} value={t} className="text-gray-300 bg-[#111]">{t}</option>)}
                </select>
              </div>
              <textarea
                rows={3}
                placeholder="Additional Notes (optional)"
                value={form.notes}
                onChange={set("notes")}
                className={`${inputClass} resize-none`}
              />
              <button
                type="submit"
                className="w-full bg-[#c2185b] hover:bg-[#ad1457] text-white font-semibold py-3 rounded-xl tracking-widest text-sm uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(194,24,91,0.5)]"
              >
                Confirm Appointment ♥
              </button>
            </form>
          )}
        </div>
        {/* Bottom Bar */}
        <div className="bg-black border-t border-[#c2185b]/20 text-[#c2185b] text-center py-5 text-sm tracking-[4px]">
          HAIR | SKIN | MAKEUP | NAILS | BRIDAL
        </div>
      </div>
    </div>
  );
}
