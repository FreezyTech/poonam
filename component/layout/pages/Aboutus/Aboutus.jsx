"use client";
import Image from "next/image";
const teamMembers = [
  {
    name: "Suneel Kumar Shrestha",
    role: "Chief Executive Officer",
    image: "/team/Suneel.webp",
  },
  {
    name: "Sanchita Rai",
    role: "Accountant",
    image: "/team/Sanchita.webp",
  },
  {
    name: "Durga Adhikari",
    role: "Trainer (Skin Therapy & Lashes Technician)",
    image: "/team/Durga.webp",
  },
   {
    name: "Ruku Shrestha",
    role: "Senior Trainer - Skin Therapy",
    image: "/team/Ruku.webp",
  },
   {
    name: "Swastika Chaudhary",
    role: "Trainer - (Make Up Artist & Nail Technician)",
    image: "/team/Swastika.webp",
  },
   {
    name: "Lali Pradhan",
    role: "Jr. Accountant",
    image: "/team/Lal.png",
  },
   {
    name: "Binod Kumal",
    role: "Sr. Accountant",
    image: "/team/Binod.png",
  },
   {
    name: "Aesha Pathak",
    role: "Store Manager",
    image: "/team/Aesha.png",
  },
];
export default function AboutUs() {
  return (
    <div className="w-full min-h-screen bg-[#050505] flex items-center justify-center p-6">
      <div className="max-w-7xl w-full bg-[#0d0d0d] rounded-[30px] shadow-2xl overflow-hidden relative">
        {/* MAIN SECTION */}
        <div className="grid md:grid-cols-2">
          {/* LEFT SIDE */}
          <div className="p-6 md:p-10 flex flex-col justify-between">
            {/* Logo + Heading */}
            <div>
              <h2 className="text-3xl font-serif text-[#c2185b] tracking-wide font-semibold">
                POONAM BEAUTY ACADEMY
              </h2>
              <h1 className="text-3xl md:text-5xl mt-6 text-[#c2185b] font-[cursive]">
                About Us ♥
              </h1>
              <p className="mt-6 text-gray-400 leading-relaxed text-sm">
                At{" "}
                <span className="text-[#c2185b] font-semibold">
                  Poonam Beauty Academy
                </span>{" "}
                , we believe that every woman is beautiful in her
                own way. Our mission is to enhance your natural beauty and make
                you feel confident, relaxed and truly special.
              </p>
            </div>
            {/* Features */}
            <div className="mt-10">
              <h3 className="text-[#c2185b] text-sm tracking-wide font-semibold mb-4">
                WHAT MAKES US DIFFERENT
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 text-center text-xs">
                <div>
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#1b1b1b] border border-[#ffb3c1]/30 flex items-center justify-center text-2xl">
                    💖
                  </div>
                  <p className="mt-2 text-gray-300">Hygienic & Safe</p>
                </div>
                <div>
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#1b1b1b] border border-[#ffb3c1]/30 flex items-center justify-center text-2xl">
                    🧴
                  </div>
                  <p className="mt-2 text-gray-300">Premium Products</p>
                </div>
                <div>
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#1b1b1b] border border-[#ffb3c1]/30 flex items-center justify-center text-2xl">
                    👩
                  </div>
                  <p className="mt-2 text-gray-300">Skilled Experts</p>
                </div>
                <div>
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#1b1b1b] border border-[#ffb3c1]/30 flex items-center justify-center text-2xl">
                    ⭐
                  </div>
                  <p className="mt-2 text-gray-300">Customer First</p>
                </div>
              </div>
            </div>
            {/* Mission */}
            <div className="mt-10">
              <h3 className="text-[#c2185b] font-semibold mb-3">
                OUR MISSION
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                To provide exceptional beauty services in a warm and friendly
                environment using high-quality products and the latest
                techniques. We continuously strive to make every visit a
                pampering experience that leaves you looking beautiful and
                feeling amazing.
              </p>
            </div>
          </div>
          {/* RIGHT SIDE */}
          <div className="relative min-h-[300px] md:min-h-[700px] bg-black">
            {/* IMAGE */}
            <Image
              src="/Courses/19.png"
              alt="Beauty"
              fill
              className="object-cover opacity-70"
            />
            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/30 z-[1]" />
            {/* CURVE */}
            <svg
              className="absolute left-0 top-0 h-full w-[140px] z-10"
              viewBox="0 0 120 600"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="curveGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#111111" />
                  <stop offset="100%" stopColor="#1b1b1b" />
                </linearGradient>
              </defs>
              <path
                d="M120,0 C30,80 30,170 100,250 C30,330 10,420 120,500 L120,600 L0,600 L0,0 Z"
                fill="url(#curveGrad)"
              />
              <path
                d="M100,0 C40,80 40,170 80,250 C40,330 20,420 100,500"
                fill="none"
                stroke="#c2185b"
                strokeWidth="2"
                strokeDasharray="6 4"
                opacity="0.5"
              />
            </svg>
            {/* TOP ACCENT */}
            <svg
              className="absolute top-0 right-0 w-32 h-32 z-10"
              viewBox="0 0 100 100"
            >
              <circle cx="100" cy="0" r="70" fill="#c2185b" opacity="0.08" />
              <circle cx="100" cy="0" r="45" fill="#c2185b" opacity="0.08" />
            </svg>
            {/* QUOTE */}
            <div className="absolute bottom-6 left-4 z-20 bg-[#0f0f0f] border border-[#c2185b]/40 text-white w-36 h-36 md:w-44 md:h-44 rounded-full flex flex-col items-center justify-center text-center shadow-2xl px-3">
              <div className="absolute inset-1 rounded-full border border-[#c2185b]/30" />
              <p className="text-[10px] uppercase tracking-wider text-[#c2185b]">
                Beauty begins the moment
              </p>
              <p className="text-xs text-gray-400">
                you decide to
              </p>
              <p className="text-lg italic text-[#c2185b] font-semibold">
                be Yourself ♥
              </p>
            </div>
          </div>
        </div>
        {/* FOUNDER CARD */}
        <div className="bg-[#0d0d0d] py-16 px-6 md:px-12 border-t border-[#c2185b]/20">
          <div className="max-w-4xl mx-auto bg-[#111111] rounded-3xl border border-[#c2185b]/20 p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-shrink-0 w-32 h-32 rounded-full overflow-hidden border-4 border-[#c2185b]/40 relative">
              <Image src="/team/Poonam.webp" alt="Punam Shrestha" fill className="object-cover" />
            </div>
            <div className="text-center md:text-left">
              <p className="text-[#c2185b] text-xs tracking-widest uppercase mb-1">Message from the Founder</p>
              <h3 className="text-2xl text-white font-semibold">Punam Shrestha</h3>
              <p className="text-gray-400 text-xs mb-4">Founder + Owner | Entrepreneur</p>
              <p className="text-gray-300 text-sm leading-relaxed">
                Imagine a career that goes beyond the everyday. A career where you blend your passion for beauty with the empowerment of running your own business. At Poonam Beauty Academy, we offer you an exclusive gateway to becoming a highly sought-after certified beautician. Our intensive training courses are specifically designed to empower you with the knowledge, skills, and confidence needed to thrive in the booming beauty industry.
              </p>
            </div>
          </div>
        </div>
        {/* TEAM SECTION */}
        <div className="bg-[#111111] py-16 px-6 md:px-12">
          <h2 className="text-center text-4xl text-[#c2185b] font-[cursive] mb-3">
            Our Team
          </h2>
          <p className="text-center text-gray-400 max-w-2xl mx-auto text-sm mb-12">
            Meet our talented beauty experts dedicated to making you look and
            feel your absolute best.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-[#181818] rounded-3xl overflow-hidden border border-[#c2185b]/10 hover:scale-105 transition-transform duration-300"
              >
                <div className="relative h-[320px]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-2xl text-[#c2185b] font-semibold">
                    {member.name}
                  </h3>
                  <p className="text-gray-400 mt-2 text-sm">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Bottom Bar */}
        <div className="bg-black border-t border-[#c2185b]/20 text-[#c2185b] text-center py-5 text-xs md:text-sm tracking-widest md:tracking-[4px]">
          HAIR | SKIN | MAKEUP | NAILS | BRIDAL
        </div>
      </div>
    </div>
  );
}