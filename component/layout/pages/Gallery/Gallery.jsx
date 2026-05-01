"use client";
import Image from "next/image";
import { useState } from "react";

const images = [
  { src: "/banner/1.PNG", category: "Makeup" },
  { src: "/banner/2.PNG", category: "Skin" },
  { src: "/banner/3.PNG", category: "Bridal" },
  { src: "/banner/4.PNG", category: "Makeup" },
  { src: "/banner/5.PNG", category: "Nails" },
  { src: "/banner/6.PNG", category: "Skin" },
  { src: "/banner/7.PNG", category: "Bridal" },
  { src: "/banner/8.PNG", category: "Hair" },
  { src: "/banner/9.PNG", category: "Makeup" },
  { src: "/banner/10.PNG", category: "Nails" },
  { src: "/banner/11.PNG", category: "Skin" },
  { src: "/banner/12.PNG", category: "Bridal" },
  { src: "/banner/13.PNG", category: "Hair" },
  { src: "/banner/14.PNG", category: "Makeup" },
  { src: "/banner/15.PNG", category: "Skin" },
  { src: "/banner/16.PNG", category: "Nails" },
  { src: "/banner/17.PNG", category: "Bridal" },
  { src: "/banner/18.PNG", category: "Hair" },
  { src: "/banner/19.PNG", category: "Makeup" },
];

const categories = [
  { name: "All", icon: "✨" },
  { name: "Makeup", icon: "💄" },
  { name: "Skin", icon: "🌸" },
  { name: "Bridal", icon: "👰" },
  { name: "Hair", icon: "💇" },
  { name: "Nails", icon: "💅" },
];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered =
    active === "All" ? images : images.filter((img) => img.category === active);

  return (
    <div className="w-full min-h-screen bg-[#050505] py-16">
      {/* Header */}
      <div className="text-center mb-14 px-6">
        <p className="text-[#c2185b] text-xs tracking-[6px] uppercase mb-3">
          Our Work
        </p>
        <h1 className="text-5xl md:text-6xl text-white font-[cursive]">
          Gallery <span className="text-[#c2185b]">✨</span>
        </h1>
        <div className="w-16 h-[2px] bg-[#c2185b] mx-auto mt-4 mb-4 rounded-full" />
        <p className="text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
          A glimpse into the transformations and artistry at Poonam Beauty Academy.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 max-w-7xl mx-auto px-6">
        {/* Sidebar */}
        <aside className="md:w-52 shrink-0">
          {/* Mobile: horizontal scroll */}
          <div className="flex md:hidden gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map(({ name, icon }) => (
              <button
                key={name}
                onClick={() => setActive(name)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border whitespace-nowrap transition-all duration-200 ${
                  active === name
                    ? "bg-[#c2185b] text-white border-[#c2185b] shadow-lg shadow-[#c2185b]/30"
                    : "bg-[#111] text-gray-400 border-[#c2185b]/20 hover:border-[#c2185b]/60 hover:text-[#c2185b]"
                }`}
              >
                <span>{icon}</span>
                {name}
              </button>
            ))}
          </div>

          {/* Desktop: vertical sidebar */}
          <div className="hidden md:block bg-[#0d0d0d] border border-[#c2185b]/10 rounded-2xl p-4 sticky top-24">
            <p className="text-[#c2185b] text-[10px] tracking-[4px] uppercase mb-4 px-2">
              Filter By
            </p>
            <div className="flex flex-col gap-2">
              {categories.map(({ name, icon }) => (
                <button
                  key={name}
                  onClick={() => setActive(name)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 w-full text-left ${
                    active === name
                      ? "bg-[#c2185b] text-white shadow-lg shadow-[#c2185b]/20"
                      : "text-gray-400 hover:bg-[#c2185b]/10 hover:text-[#c2185b]"
                  }`}
                >
                  <span className="text-base">{icon}</span>
                  {name}
                  {active === name && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </button>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#c2185b]/10 text-center">
              <p className="text-gray-600 text-xs">
                {filtered.length} photos
              </p>
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1 columns-2 sm:columns-3 lg:columns-3 gap-4">
          {filtered.map((img, i) => (
            <div
              key={i}
              className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-[#c2185b]/10 cursor-pointer group relative"
              onClick={() => setLightbox(img.src)}
            >
              <Image
                src={img.src}
                alt={img.category}
                width={400}
                height={300}
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-between p-4">
                <span className="text-white text-xs tracking-widest uppercase font-medium">
                  {img.category}
                </span>
                <span className="text-[#c2185b] text-lg">+</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-5 right-6 text-white text-3xl hover:text-[#c2185b] transition-colors"
            onClick={() => setLightbox(null)}
          >
            ✕
          </button>
          <div
            className="relative max-w-3xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox}
              alt="Gallery"
              width={900}
              height={700}
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl"
            />
          </div>
        </div>
      )}

      {/* Bottom Bar */}
      <div className="mt-16 text-center text-[#c2185b]/50 text-xs tracking-[6px] uppercase">
        Hair &nbsp;·&nbsp; Skin &nbsp;·&nbsp; Makeup &nbsp;·&nbsp; Nails &nbsp;·&nbsp; Bridal
      </div>
    </div>
  );
}
