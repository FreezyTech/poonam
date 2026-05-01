"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative min-h-screen h-screen bg-black text-white overflow-hidden">
      {/* BACKGROUND IMAGE (flowers) */}
      <Image
        src="/home/bg.png"
        alt="bg"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/20"></div>
      {/* GLOW LIGHT */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-pink-500/30 blur-[150px]"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex items-center justify-between">
        {/* LEFT TEXT */}
        <div className="max-w-xl">
          <h1 className="text-[48px] font-bold leading-none">
            Раскройте
          </h1>
          <h2 className="text-[56px] font-bold text-pink-500 -mt-2">
            себе
          </h2>
          <p className="mt-4 text-gray-300 text-sm">
            Отправляйтесь в трансформационное путешествие
            к личностному росту и успеху
          </p>
          <button className="mt-6 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm hover:bg-white/20 transition">
            Начать своё путешествие
          </button>
        </div>
        {/* RIGHT - MAKEUP KIT IMAGE */}
        <div className="relative w-[420px] h-[420px] flex-shrink-0">
          <Image
            src="/home/kit.png"
            alt="makeup kit"
            fill
            className="object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </div>
  );
}