"use client";

import Image from "next/image";

const SERVICES = [
  ["👰", "BRIDAL MAKEUP", "Look the most beautiful on your special day"],
  ["💇", "HAIR STYLING", "Trendy styles for every occasion"],
  ["✨", "SKIN CARE", "Glow with healthy radiant skin"],
  ["💅", "NAIL ART", "Perfect nails, perfect you"],
  ["🌸", "WAXING & THREADING", "Smooth, clean & flawless you"],
  ["🎨", "MEHENDI", "Intricate designs for every celebration"],
];
export default function Banner() {
  return (
    <section className="relative w-full min-h-screen flex flex-col overflow-hidden bg-black text-white overflow-x-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.12),transparent_35%),linear-gradient(135deg,#050505,#111,#050505)]" />

      {/* Decorative leaves */}
      <div className="absolute top-0 left-0 text-[#e879a0] text-4xl md:text-6xl opacity-70">❧</div>
      <div className="absolute bottom-20 right-6 text-[#e879a0] text-4xl md:text-6xl opacity-70 rotate-180">❧</div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex-1 max-w-[1366px] w-full mx-auto px-4 md:px-10 py-8 flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-4 items-center">
        {/* LEFT CONTENT */}
        <div className="w-full lg:col-span-4 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
          <div className="flex items-center gap-3 mb-4 justify-center lg:justify-start">
            <div className="w-12 h-12 border-2 border-[#e879a0] rounded-full flex items-center justify-center text-[#e879a0] text-xl">
              ♡
            </div>
            <div>
              <h2 className="text-2xl md:text-4xl font-serif text-[#f472b6] leading-none">Poonam Beauty </h2>
              <p className="tracking-[0.4em] text-[#f472b6] text-xs mt-1">Academy</p>
            </div>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl leading-tight">
            <span className="text-[#f472b6]">Enhance</span>{" "}
            <span>Your Beauty</span>
            <br />
            Reveal Your{" "}
            <span className="text-[#f472b6] italic font-light">Confidence</span>
          </h1>
          <p className="mt-4 text-[#f472b6] tracking-[0.25em] font-semibold text-sm">
            BEAUTY THAT REFLECTS YOU
          </p>
          <div className="mt-6 w-full">
            <h3 className="text-[#f472b6] tracking-[0.18em] font-bold mb-3 text-sm">OUR SERVICES</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {SERVICES.map(([icon, title, desc], i) => (
                <div key={i} className="flex gap-2">
                  <div className="w-9 h-9 shrink-0 rounded-full border border-[#e879a0] flex items-center justify-center text-[#f472b6] text-sm">
                    {icon}
                  </div>
                  <div>
                    <h4 className="tracking-widest font-bold text-[10px]">{title}</h4>
                    <p className="text-gray-300 leading-snug text-[10px]">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* CENTER IMAGE */}
        <div className="w-full lg:col-span-5 flex flex-col items-center gap-4">
          <div className="relative rounded-full overflow-hidden border-[3px] border-[#e879a0] shadow-2xl shadow-pink-900/40 w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px]">
            <Image
              src="/banner/16.PNG"
              alt="Bridal makeup"
              fill
              className="object-cover"
            />
          </div>
          <div className="bg-[#090909] border-2 border-[#e879a0] rounded-[30px] px-8 py-3 text-center shadow-xl">
            <p className="text-sm font-serif">Let Us Bring Out</p>
            <p className="text-[#f472b6] italic font-serif text-xl">the Best in You</p>
          </div>
        </div>
        {/* RIGHT POLAROID IMAGES */}
        <div className="hidden lg:block lg:col-span-3 relative h-full min-h-[520px]">
          <Polaroid src="/banner/2.PNG" style={{top: '0px',   left: '60px', rotate: '6deg'}} />
          <Polaroid src="/banner/12.PNG" style={{top: '60px',  left: '0px',  rotate: '-3deg'}} />
          <Polaroid src="/banner/4.PNG" style={{top: '180px', left: '70px', rotate: '4deg'}} />
          <Polaroid src="/banner/11.PNG" style={{top: '260px', left: '10px', rotate: '-5deg'}} />
          <Polaroid src="/banner/16.PNG" style={{top: '360px', left: '50px', rotate: '2deg'}} />
        </div>
      </div>
    </section>
  );
}
function Polaroid({ src, style }) {
  return (
    <div className="absolute bg-white p-2 pb-7 shadow-xl" style={{width: '140px', height: '160px', ...style}}>
      <div className="relative w-full" style={{height: '120px'}}>
        <Image src={src} alt="Beauty service" fill className="object-cover" />
      </div>
    </div>
  );
}
