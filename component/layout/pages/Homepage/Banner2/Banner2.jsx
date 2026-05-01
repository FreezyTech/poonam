import Image from "next/image";

export default function Banner2() {
  return (
    <section className="relative w-full overflow-hidden bg-[#050505] flex flex-col md:block md:h-[420px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,105,180,0.12),transparent_35%)]" />

      {/* Left Side */}
      <div className="relative z-10 md:absolute md:h-full md:w-[45%] px-6 md:px-12 py-8 md:py-10 flex flex-col justify-center">
        <div className="flex items-center gap-3 md:gap-5 mb-5 md:mb-8">
          <div className="text-[#ec4899] text-4xl md:text-7xl">☙</div>
          <h1 className="text-[#e75480] font-extrabold text-3xl md:text-5xl leading-tight">
           Poonam  <br /> Beauty Academy
          </h1>
        </div>

        <div className="space-y-2 md:space-y-3">
          <p className="text-[#ff9ec4] text-sm md:text-lg italic tracking-widest uppercase">Where Beauty Meets Art</p>
          <p className="text-white text-sm md:text-base leading-relaxed max-w-[380px]">
            Elevate your look with our expert makeup artists. From bridal glam to everyday elegance — we make you shine.
          </p>
          <p className="text-[#e75480] font-semibold text-xs md:text-sm tracking-wider">✦ Book Your Appointment Today ✦</p>
        </div>
      </div>

      {/* Divider */}
      <div className="relative z-20 w-full h-[5px] md:hidden bg-gradient-to-r from-[#ff9ec4] to-[#e75480]" />
      <div className="hidden md:block absolute top-0 left-[43%] h-full w-[20px] bg-gradient-to-b from-[#ff9ec4] to-[#e75480] skew-x-[-12deg] z-20" />

      {/* Right Collage */}
      <div className="relative h-[220px] md:absolute md:top-0 md:right-0 md:h-full w-full md:w-[58%] grid grid-cols-2 grid-rows-2 gap-2 md:gap-3 md:rotate-[-2deg] md:scale-110 md:origin-center">
        <BannerImg src="/banner/2.PNG" />
        <BannerImg src="/banner/2.PNG" />
        <BannerImg src="/banner/2.PNG" />
        <BannerImg src="/banner/2.PNG" />
      </div>
    </section>
  );
}

function BannerImg({ src }) {
  return (
    <div className="relative overflow-hidden border-[6px] border-black">
      <Image src={src} alt="Makeup salon" fill className="object-cover" />
    </div>
  );
}