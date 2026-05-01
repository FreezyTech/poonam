"use client";

import { ArrowRight, Sparkles, Star } from "lucide-react";

const services = [
  {
    title: "Skin Care",
    desc: "Professional skin treatments for glowing and healthy skin.",
    icon: "💆‍♀️",
    tag: "Most Popular",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop",
    features: ["Deep Cleansing", "Anti-Aging", "Brightening"],
  },
  {
    title: "Hair Styling",
    desc: "Trendy cuts, coloring, and styling for every occasion.",
    icon: "💇‍♀️",
    tag: "Trending",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop",
    features: ["Hair Color", "Keratin", "Styling"],
  },
  {
    title: "Nail Care",
    desc: "Manicure, pedicure, and nail art services.",
    icon: "💅",
    tag: "New",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop",
    features: ["Nail Art", "Gel Polish", "Pedicure"],
  },
];

export default function Services() {
  return (
    <section className="relative bg-[#080808] py-28 px-4 overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/20 text-pink-400 text-xs font-semibold px-4 py-2 rounded-full mb-5 tracking-wide">
            <Sparkles size={12} className="animate-pulse" /> OUR SERVICES
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Elevate Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400">
              Natural Beauty
            </span>
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
            Premium beauty treatments crafted to enhance your glow and boost your confidence.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-7">
          {services.map((item, i) => (
            <div
              key={i}
              className="group relative bg-gradient-to-b from-white/[0.04] to-transparent border border-white/8 rounded-3xl overflow-hidden hover:border-pink-500/40 hover:shadow-[0_8px_40px_rgba(236,72,153,0.18)] transition-all duration-500 cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/40 to-transparent" />

                {/* Tag badge */}
                <div className="absolute top-3 right-3 bg-pink-500/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wide">
                  {item.tag}
                </div>

                {/* Icon */}
                <div className="absolute bottom-4 left-4 w-12 h-12 rounded-2xl bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>

                {/* Rating */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1 bg-black/50 backdrop-blur-sm border border-white/10 rounded-full px-2.5 py-1">
                  <Star size={10} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-white text-[10px] font-semibold">4.9</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-base font-bold text-white mb-1.5 group-hover:text-pink-300 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-4">{item.desc}</p>

                {/* Feature pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {item.features.map((f, j) => (
                    <span
                      key={j}
                      className="text-[10px] text-pink-300/80 bg-pink-500/10 border border-pink-500/20 px-2.5 py-0.5 rounded-full"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-600 group-hover:text-gray-400 transition-colors duration-300">
                    Book Now
                  </span>
                  <button className="w-8 h-8 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-400 flex items-center justify-center group-hover:bg-pink-500 group-hover:text-white group-hover:border-pink-500 group-hover:shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-all duration-300">
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Bottom glow line on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
