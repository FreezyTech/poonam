import { Sparkles, ArrowRight } from 'lucide-react';

const courses = [
  { title: "Makeup Artistry", desc: "Master professional makeup techniques for all occasions and skin types.", img: "/banner/2.PNG" },
  { title: "Nail Art Certification Course", desc: "Learn creative nail art designs and earn a professional certification.", img: "/banner/2.PNG" },
  { title: "Barber Certification", desc: "Professional barbering skills with certification upon completion.", img: "/banner/2.PNG" },
  { title: "Salon Management Course", desc: "Learn to manage and run a successful salon business professionally.", img: "/banner/2.PNG" },
];
const Courses = () => {
  return (
    <div className="mt-24 bg-[#0a0a0a] min-h-screen px-6 py-12">
      <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
        <Sparkles size={12} /> Our Courses
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        Learn Beauty Skills <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">Professionally</span>
      </h2>
      <p className="text-gray-400 text-sm mb-12 max-w-xl mx-auto">
        Certified courses designed by industry experts to launch your beauty career.
      </p>
      <div className="grid md:grid-cols-4 gap-5">
        {courses.map((course, i) => (
          <div
            key={i}
            className="group relative bg-black border border-white/10 rounded-2xl overflow-hidden hover:border-pink-500/50 hover:shadow-[0_0_25px_rgba(236,72,153,0.15)] transition-all duration-300"
          >
            <div className="relative overflow-hidden">
              <img
                src={course.img}
                alt={course.title}
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
            <div className="p-4">
              <h3 className="text-sm font-semibold text-white mb-1.5">{course.title}</h3>
              <p className="text-gray-400 text-xs mb-3 leading-relaxed">{course.desc}</p>
              <button className="flex items-center gap-1.5 text-xs font-medium text-pink-400 hover:text-pink-300 group-hover:gap-2.5 transition-all duration-300">
                Learn More <ArrowRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Courses;
