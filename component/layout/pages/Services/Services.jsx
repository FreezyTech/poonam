"use client";
import { useState } from "react";
import Image from "next/image";

const categories = ["All", "Makeup", "Skin", "Bridal", "Hair", "Nails"];

const services = [
  {
    category: "Makeup",
    title: "Party Makeup",
    desc: "Glamorous looks for every celebration.",
    icon: "💄",
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=400&fit=crop",
  },
  {
    category: "Makeup",
    title: "HD Makeup",
    desc: "Flawless finish for photos and events.",
    icon: "✨",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&h=400&fit=crop",
  },
  {
    category: "Skin",
    title: "Deep Cleansing Facial",
    desc: "Purify and refresh your skin deeply.",
    icon: "💆‍♀️",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop",
  },
  {
    category: "Skin",
    title: "Anti-Aging Treatment",
    desc: "Restore youthful glow and elasticity.",
    icon: "🌿",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&h=400&fit=crop",
  },
  {
    category: "Bridal",
    title: "Bridal Makeup",
    desc: "Look stunning on your special day.",
    icon: "👰",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
  },
  {
    category: "Bridal",
    title: "Bridal Package",
    desc: "Complete head-to-toe bridal experience.",
    icon: "💍",
    img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=400&fit=crop",
  },
  {
    category: "Hair",
    title: "Hair Coloring",
    desc: "Vibrant colors tailored to your style.",
    icon: "🎨",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop",
  },
  {
    category: "Hair",
    title: "Keratin Treatment",
    desc: "Smooth, frizz-free hair for weeks.",
    icon: "💇‍♀️",
    img: "https://images.unsplash.com/photo-1560066984-138daaa4e4e4?w=600&h=400&fit=crop",
  },
  {
    category: "Nails",
    title: "Nail Art",
    desc: "Creative designs for every occasion.",
    icon: "💅",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop",
  },
  {
    category: "Nails",
    title: "Gel Manicure",
    desc: "Long-lasting shine and protection.",
    icon: "🌸",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop",
  },
];

const categoryIcons = {
  All: "✦",
  Makeup: "💄",
  Skin: "💆‍♀️",
  Bridal: "👰",
  Hair: "💇‍♀️",
  Nails: "💅",
};

export default function Services() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? services : services.filter((s) => s.category === active);

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* SIDEBAR */}
      <aside className="w-56 shrink-0 bg-[#0d0d0d] border-r border-[#c2185b]/20 sticky top-0 h-screen flex flex-col pt-10 px-4 gap-2">
        <p className="text-[#c2185b] text-[10px] tracking-widest uppercase font-semibold mb-4 px-2">
          Categories
        </p>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 text-left ${
              active === cat
                ? "bg-[#c2185b] text-white shadow-[0_0_20px_rgba(194,24,91,0.4)]"
                : "text-gray-400 hover:bg-[#1a1a1a] hover:text-white"
            }`}
          >
            <span className="text-base">{categoryIcons[cat]}</span>
            {cat}
          </button>
        ))}
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-10">
        <div className="mb-10">
          <h1 className="text-4xl font-[cursive] text-[#c2185b]">
            {active === "All" ? "All Services" : `${active} Services`}
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            {filtered.length} service{filtered.length !== 1 ? "s" : ""} available
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item, i) => (
            <div
              key={i}
              className="group bg-[#0d0d0d] rounded-3xl overflow-hidden border border-[#c2185b]/10 hover:border-[#c2185b]/40 hover:shadow-[0_8px_40px_rgba(194,24,91,0.15)] transition-all duration-400"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-black/30 to-transparent" />
                <span className="absolute top-3 right-3 bg-[#c2185b]/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                  {item.category}
                </span>
                <span className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-xl">
                  {item.icon}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-white font-semibold text-base mb-1 group-hover:text-[#c2185b] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-4">
                  {item.desc}
                </p>
                <button className="text-xs text-[#c2185b] border border-[#c2185b]/40 px-4 py-1.5 rounded-full hover:bg-[#c2185b] hover:text-white transition-all duration-200">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
