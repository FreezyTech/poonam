"use client";
import Image from "next/image";

const blogs = [
  {
    category: "Makeup",
    title: "10 Makeup Tips Every Beginner Should Know",
    excerpt:
      "Starting your makeup journey? These essential tips will help you build a flawless base and master everyday looks with confidence.",
    date: "June 12, 2025",
    readTime: "5 min read",
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=700&h=450&fit=crop",
    author: "Durga Adhikari",
  },
  {
    category: "Skin",
    title: "The Ultimate Guide to a Glowing Skin Routine",
    excerpt:
      "Discover the step-by-step skincare routine our experts swear by — from cleansing to moisturizing and everything in between.",
    date: "May 28, 2025",
    readTime: "7 min read",
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&h=450&fit=crop",
    author: "Ruku Shrestha",
  },
  {
    category: "Bridal",
    title: "How to Choose the Perfect Bridal Look",
    excerpt:
      "Your wedding day deserves a look that's uniquely you. Here's how to work with your artist to create a timeless bridal makeup.",
    date: "May 10, 2025",
    readTime: "6 min read",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=700&h=450&fit=crop",
    author: "Swastika Chaudhary",
  },
  {
    category: "Hair",
    title: "Top Hair Care Secrets for Healthy, Shiny Hair",
    excerpt:
      "From keratin treatments to daily habits, our senior trainers share the secrets behind salon-worthy hair every day.",
    date: "April 22, 2025",
    readTime: "4 min read",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&h=450&fit=crop",
    author: "Ruku Shrestha",
  },
  {
    category: "Nails",
    title: "Nail Art Trends You Need to Try This Season",
    excerpt:
      "From minimalist designs to bold statement nails, explore the hottest nail art trends taking over salons right now.",
    date: "April 5, 2025",
    readTime: "3 min read",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=700&h=450&fit=crop",
    author: "Swastika Chaudhary",
  },
  {
    category: "Skin",
    title: "Anti-Aging Treatments: What Actually Works",
    excerpt:
      "Cut through the noise — our skin therapy experts break down which anti-aging treatments deliver real, lasting results.",
    date: "March 18, 2025",
    readTime: "8 min read",
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=700&h=450&fit=crop",
    author: "Durga Adhikari",
  },
];

export default function Blog() {
  const [featured, ...rest] = blogs;

  return (
    <div className="min-h-screen bg-[#050505]">
      <main className="p-10">
        <div className="mb-10">
          <h1 className="text-4xl font-[cursive] text-[#c2185b]">Beauty Blog</h1>
          <p className="text-gray-500 text-sm mt-2">{blogs.length} articles</p>
        </div>

        {/* FEATURED POST */}
        {featured && (
          <div className="group relative rounded-3xl overflow-hidden border border-[#c2185b]/20 hover:border-[#c2185b]/50 transition-all duration-300 mb-10 cursor-pointer">
            <div className="relative h-72 w-full">
              <Image
                src={featured.img}
                alt={featured.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <span className="bg-[#c2185b] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                {featured.category}
              </span>
              <h2 className="text-2xl md:text-3xl text-white font-semibold mt-3 group-hover:text-[#c2185b] transition-colors duration-300">
                {featured.title}
              </h2>
              <p className="text-gray-300 text-sm mt-2 max-w-2xl leading-relaxed">
                {featured.excerpt}
              </p>
              <div className="flex items-center gap-4 mt-4 text-gray-400 text-xs">
                <span>✍️ {featured.author}</span>
                <span>📅 {featured.date}</span>
                <span>⏱ {featured.readTime}</span>
              </div>
            </div>
          </div>
        )}

        {/* REST OF POSTS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {rest.map((blog, i) => (
            <div
              key={i}
              className="group bg-[#0d0d0d] rounded-3xl overflow-hidden border border-[#c2185b]/10 hover:border-[#c2185b]/40 hover:shadow-[0_8px_40px_rgba(194,24,91,0.15)] transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={blog.img}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-black/20 to-transparent" />
                <span className="absolute top-3 right-3 bg-[#c2185b]/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                  {blog.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-white font-semibold text-base mb-2 group-hover:text-[#c2185b] transition-colors duration-300 leading-snug">
                  {blog.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-4">
                  {blog.excerpt}
                </p>
                <div className="flex items-center justify-between text-gray-600 text-[11px]">
                  <span>{blog.date}</span>
                  <span className="text-[#c2185b]">{blog.readTime}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-[#c2185b]/10 text-gray-500 text-xs">
                  ✍️ {blog.author}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
