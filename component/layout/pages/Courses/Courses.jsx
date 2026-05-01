import Image from "next/image";

const courses = [
  { title: "Makeup Artistry", image: "/Courses/1.WEBP", description: "This certification course is designed to equip individuals with the fundamental knowledge and skills necessary to become professional makeup artists. Through a combination of theory and hands-on practice, students will gain expertise in various makeup techniques, product application, and client consultation. Upon successful completion of the course and a final assessment, students will earn a Makeup Artistry Certification." },
  { title: "Nail Art Certification Course", image: "/Courses/2.WEBP", description: "Transform your passion for nail art into a thriving career. Our certification course equips you with the skills and knowledge to create stunning designs. Learn from industry experts, gain hands-on experience, and build a successful nail business." },
  { title: "Lashes Extension", image: "/Courses/3.WEBP", description: "Transform your love for lash extension into a thriving career with our Lash Extension certification course. Learn from experts, perfect your designs, and gain the skills to launch and grow your own nail business." },
  { title: "Mani Pedi Specialization", image: "/Courses/4.WEBP", description: "This comprehensive course is designed to equip you with the knowledge and skills necessary to become a certified specialist in Mani Pedis, Nail Art, and Nail Extensions. You will gain in-depth knowledge of foot and nail care, various nail art techniques, and the application of different extension methods like acrylics and gels. Upon successful completion, you will be confident in providing exceptional services to your clients and enhancing their natural beauty." },
  { title: "Hair Styling and Design", image: "/Courses/5.WEBP", description: "This course is designed to equip you with the fundamental and advanced skills necessary to become a certified hairstylist with a focus on incorporating traditional Russian techniques." },
  { title: "Skin Therapy and Skin Care", image: "/Courses/6.WEBP", description: "This course provides comprehensive training in skin anatomy, physiology, and various skin care practices. Upon successful completion, students will earn a certificate in Skin Therapy and Skin Care, equipping them with the knowledge and skills to pursue a career in the skincare industry." },
  { title: "Barber Certification", image: "/Courses/7.WEBP", description: "Our Barber Certification Course is designed to equip aspiring barbers with the skills, knowledge, and confidence to excel in this dynamic industry. Whether you’re a passionate individual looking to start a new career or a seasoned stylist aiming to enhance your craft, this comprehensive program offers the perfect foundation for success." },
  { title: "Salon Management Course Certification", image: "/Courses/8.WEBP", description: "Optimize your salon with the Salon Management Course. Learn to run an efficient business, develop leadership skills, and build a thriving, self-sustaining team." },
];

export default function Courses() {
  return (
    <main className="bg-black text-[#d8c3a5] font-serif">
      {/* HERO */}
      <section className="min-h-screen grid lg:grid-cols-2 border-b border-neutral-800">
        <div className="p-8 md:p-16 flex flex-col justify-center">
          <p className="uppercase tracking-[0.35em] text-xs text-neutral-400 mb-5">
            Professional Beauty Academy
          </p>

          <h1 className="text-5xl md:text-7xl leading-[0.9] font-light text-pink-400">
            HAIR & <br /> MAKE UP
          </h1>

          <p className="italic text-3xl md:text-4xl mt-4 text-pink-400">Be You</p>

          <p className="text-neutral-400 text-sm leading-7 mt-8 max-w-md">
            Learn professional beauty skills with expert guidance, practical
            training, and certification-focused courses.
          </p>
          <button className="mt-8 w-fit bg-pink-400 text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
            Explore Courses
          </button>
        </div>

        <div className="relative min-h-[500px]">
          <Image
            src="/banner/12.png"
            alt="Beauty academy"
            fill
            className="object-cover grayscale-[20%]"
          />
        </div>
      </section>

      {/* COURSES */}
      <section className="px-6 md:px-16 py-20 border-b border-neutral-800">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="uppercase tracking-[0.3em] text-xs text-neutral-500 mb-4">
              Our Courses
            </p>
            <h2 className="text-4xl md:text-5xl italic font-light text-pink-400">
              Professional Certification Programs
            </h2>
          </div>

          <p className="text-neutral-400 text-sm leading-7 max-w-md">
            Build your career in beauty, salon, hair, skin, nails, lashes, and
            professional grooming industry.
          </p>
        </div>

        <div className="flex flex-col border border-neutral-800">
          {courses.map((course, index) => (
            <div
              key={course.title}
              className={`grid lg:grid-cols-2 border-b border-neutral-800 group ${
                index % 2 === 0 ? "" : "lg:[direction:rtl]"
              }`}
            >
              <div className="relative min-h-[280px] lg:[direction:ltr]">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover grayscale-[20%]"
                />
              </div>

              <div className="p-8 md:p-12 flex flex-col justify-center bg-[#050505] group-hover:bg-[#111] transition lg:[direction:ltr]">
                <span className="text-sm text-neutral-500 mb-4">0{index + 1}</span>
                <h3 className="text-2xl font-bold leading-snug text-pink-400 transition">
                  {course.title}
                </h3>
                <p className="mt-4 text-sm text-white leading-7">
                  {course.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section className="grid lg:grid-cols-2 border-b border-neutral-800">
        <div className="p-8 md:p-16 flex flex-col justify-center">
          <p className="uppercase tracking-[0.3em] text-xs text-neutral-500 mb-5">
            Hands-on Learning
          </p>
          <h2 className="text-4xl md:text-5xl italic font-light mb-7 text-pink-400">
            Learn Skills That Build Confidence
          </h2>
          <p className="text-neutral-400 text-sm leading-8 max-w-lg">
            From makeup artistry to salon management, every course is designed
            to help students gain real practical experience with professional
            techniques.
          </p>
          <button className="mt-8 w-fit bg-pink-400 text-white px-8 py-3 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
            Join Now
          </button>
        </div>
        <div className="relative min-h-[520px]">
          <Image
            src="/banner/8.png"
            alt="Beauty training"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 md:px-16 py-20 text-center">
        <h2 className="text-4xl md:text-6xl italic font-light text-pink-400">
          Start Your Beauty Career Today
        </h2>

        <p className="text-neutral-400 text-sm leading-7 mt-6 max-w-xl mx-auto">
          Choose the right course and begin your professional journey with
          confidence.
        </p>

        <button className="mt-8 bg-pink-400 text-white px-10 py-4 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
          Contact Academy
        </button>
      </section>
    </main>
  );
}