"use client";

import { Sparkles, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Shreya Rai",
    role: "Beautician",
    avatar: "https://i.pravatar.cc/80?img=47",
    rating: 5,
    text: "One of the best beauty parlours for professional hair styling, skincare, and bridal makeup services. Highly recommended for anyone looking for quality beauty care ",
  },
  {
    name: "Roshika Gautam",
    role: "Hair Specialist Role",
    avatar: "https://i.pravatar.cc/80?img=45",
    rating: 5,
    text: "This beauty parlour offers stunning bridal makeup services with expert artists. Perfect place for wedding makeup and complete beauty transformation.",
  },
  {
    name: "Ravika Chaudhari",
    role: "Bridal Makeup Artist",
    avatar: "https://i.pravatar.cc/80?img=44",
    rating: 5,
    text: "Amazing experience with their hair cutting, coloring, and facial treatments. This beauty parlour truly provides top-quality beauty services.",
  },
];
export default function Testimonials() {
  return (
    <section className="relative bg-[#0a0a0a] py-24 px-4 overflow-hidden">


      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
          <Sparkles size={12} /> Customer Reviews
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          What they say{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
           our clients
          </span>
        </h2>
        <p className="text-gray-400 text-sm mb-14 max-w-xl mx-auto">
          Real stories of real people who trust us with their beauty.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group relative bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 text-left hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)] transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote
                size={28}
                className="text-pink-500/40 mb-4 group-hover:text-pink-500/70 transition-colors duration-300"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={13} className="fill-pink-400 text-pink-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6">{t.text}</p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-pink-500/40"
                />
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
