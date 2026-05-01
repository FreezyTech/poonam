"use client";
import { useState } from "react";
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", phone: "", message: "" });
  };
  return (
    <div className="w-full min-h-screen bg-[#050505] flex items-center justify-center p-6">
      <div className="max-w-7xl w-full bg-[#0d0d0d] rounded-[30px] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="text-center py-14 px-6 border-b border-[#c2185b]/20">
          <p className="text-[#c2185b] text-xs tracking-[0.3em] uppercase mb-2">Get In Touch</p>
          <h1 className="text-5xl text-[#c2185b] font-[cursive]">Contact Us ♥</h1>
          <p className="text-gray-400 text-sm mt-4 max-w-xl mx-auto">
            We'd love to hear from you. Reach out for bookings, enquiries, or just to say hello!
          </p>
        </div>
        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-10 py-10 border-b border-[#c2185b]/20">
          {[
            { icon: "📍", label: "Address", value: "New Baneshwor, Kathmandu, Nepal" },
            { icon: "📞", label: "Phone", value: "+977-9705595555", href: "tel:+9779705595555" },
            { icon: "✉️", label: "Email", value: "pbacademynepal@gmail.com", href: "mailto:pbacademynepal@gmail.com" },
          ].map((item) => (
            <div key={item.label} className="bg-[#111] rounded-2xl border border-[#c2185b]/20 p-6 flex items-start gap-4 hover:border-[#c2185b]/50 transition-all duration-300">
              <span className="text-2xl">{item.icon}</span>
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
        {/* Form + Map */}
        <div className="grid md:grid-cols-2 gap-0">
          {/* Contact Form */}
          <div className="p-10 border-r border-[#c2185b]/20">
            <h2 className="text-2xl text-[#c2185b] font-semibold mb-6">Send a Message</h2>
            {sent ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <span className="text-5xl mb-4">💌</span>
                <p className="text-[#c2185b] text-xl font-semibold">Message Sent!</p>
                <p className="text-gray-400 text-sm mt-2">We'll get back to you shortly.</p>
                <button onClick={() => setSent(false)} className="mt-6 text-xs text-[#c2185b] border border-[#c2185b]/40 px-4 py-2 rounded-full hover:bg-[#c2185b]/10 transition">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { name: "name", placeholder: "Your Name", type: "text" },
                  { name: "email", placeholder: "Email Address", type: "email" },
                  { name: "phone", placeholder: "Phone Number", type: "tel" },
                ].map((field) => (
                  <input
                    key={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    required={field.name !== "phone"}
                    value={form[field.name]}
                    onChange={(e) => setForm({ ...form, [field.name]: e.target.value })}
                    className="w-full bg-[#111] border border-[#c2185b]/20 rounded-xl px-4 py-3 text-gray-300 text-sm placeholder-gray-600 focus:outline-none focus:border-[#c2185b]/60 transition"
                  />
                ))}
                <textarea
                  rows={4}
                  placeholder="Your Message"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-[#111] border border-[#c2185b]/20 rounded-xl px-4 py-3 text-gray-300 text-sm placeholder-gray-600 focus:outline-none focus:border-[#c2185b]/60 transition resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-[#c2185b] hover:bg-[#ad1457] text-white font-semibold py-3 rounded-xl tracking-widest text-sm uppercase transition-all duration-300 hover:shadow-[0_0_20px_rgba(194,24,91,0.5)]"
                >
                  Send Message ♥
                </button>
              </form>
            )}
          </div>
          {/* Google Map */}
          <div className="relative min-h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.385!2d85.33358!3d27.69389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198db4b8b8b9%3A0x6e8f5e3b2c1a4d5e!2sNew%20Baneshwor%2C%20Kathmandu%2044600%2C%20Nepal!5e0!3m2!1sen!2snp!4v1700000000000!5m2!1sen!2snp"
              className="absolute inset-0 w-full h-full"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Poonam Beauty Academy Location" />
            {/* Map overlay label */}
            <div className="absolute top-4 left-4 bg-[#0d0d0d]/90 border border-[#c2185b]/40 rounded-xl px-4 py-2 z-10">
              <p className="text-[#c2185b] text-xs font-semibold tracking-wider">📍 Find Us Here</p>
              <p className="text-gray-400 text-xs mt-0.5">New Baneshwor, Kathmandu</p>
            </div>
          </div>
        </div>
        {/* Hours */}
        <div className="bg-[#111] border-t border-[#c2185b]/20 px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🕐</span>
            <div>
              <p className="text-[#c2185b] text-xs tracking-widest uppercase">Working Hours</p>
              <p className="text-gray-300 text-sm">Monday – Saturday: 9:00 AM – 7:00 PM</p>
            </div>
          </div>
          <div className="flex gap-3">
            {[
              { label: "Instagram", href: "https://www.instagram.com/pbacademynepal", icon: <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608C4.516 2.497 5.783 2.226 7.149 2.163 8.415 2.105 8.795 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.197.157 3.355.673 2.014 2.014.673 3.355.157 5.197.072 7.052.013 8.332 0 8.741 0 12c0 3.259.013 3.668.072 4.948.085 1.855.601 3.697 1.942 5.038 1.341 1.341 3.183 1.857 5.038 1.942C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.855-.085 3.697-.601 5.038-1.942 1.341-1.341 1.857-3.183 1.942-5.038.059-1.28.072-1.689.072-4.948s-.013-3.668-.072-4.948c-.085-1.855-.601-3.697-1.942-5.038C20.645.673 18.803.157 16.948.072 15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg> },
              { label: "Facebook", href: "https://www.facebook.com/pbacademynepal", icon: <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg> },
            ].map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gradient-to-br from-[#c2185b] to-[#880e4f] flex items-center justify-center hover:scale-110 hover:shadow-[0_0_14px_rgba(194,24,91,0.7)] transition-all duration-300">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        {/* Bottom Bar */}
        <div className="bg-black border-t border-[#c2185b]/20 text-[#c2185b] text-center py-5 text-sm tracking-[4px]">
          HAIR | SKIN | MAKEUP | NAILS | BRIDAL
        </div>
      </div>
    </div>
  );
}
