"use client";
import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Hair Styling",
  "Skin Care",
  "Bridal Makeup",
  "Nail Art",
  "Facial & Cleanup",
  "Threading & Waxing",
];

export default function Footer() {
  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes borderGlow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes floatUp {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .shimmer-text {
          background: linear-gradient(90deg, #ff69b4, #ff1493, #ffb6c1, #ff1493, #ff69b4);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 3s linear infinite;
        }
        .luxury-link {
          position: relative;
          display: inline-block;
          color: #d1d5db;
          transition: color 0.3s;
        }
        .luxury-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: linear-gradient(90deg, #ff1493, #ff69b4);
          transition: width 0.35s ease;
        }
        .luxury-link:hover { color: #ff69b4; }
        .luxury-link:hover::after { width: 100%; }
        .social-btn {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ff1493, #be185d);
          transition: transform 0.3s, box-shadow 0.3s;
          animation: floatUp 3s ease-in-out infinite;
        }
        .social-btn:hover {
          transform: scale(1.2) translateY(-3px);
          box-shadow: 0 0 18px rgba(255, 20, 147, 0.8);
        }
        .social-btn:nth-child(2) { animation-delay: 0.4s; }
        .social-btn:nth-child(3) { animation-delay: 0.8s; }
        .footer-col {
          animation: fadeInUp 0.7s ease both;
        }
        .footer-col:nth-child(1) { animation-delay: 0.1s; }
        .footer-col:nth-child(2) { animation-delay: 0.2s; }
        .footer-col:nth-child(3) { animation-delay: 0.3s; }
        .footer-col:nth-child(4) { animation-delay: 0.4s; }
        .glow-divider {
          height: 2px;
          background: linear-gradient(90deg, transparent, #ff1493, #ff69b4, #ff1493, transparent);
          animation: borderGlow 2.5s ease-in-out infinite;
        }
        .section-title {
          font-size: 0.8rem;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #ff69b4;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(255, 20, 147, 0.3);
        }
      `}</style>

      <footer
        style={{
          background: "linear-gradient(180deg, #000000 0%, #0d0008 50%, #000000 100%)",
          borderTop: "1px solid rgba(255,20,147,0.2)",
        }}
      >
        {/* Glowing top border */}
        <div className="glow-divider" />

        <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="footer-col">
            <div className="mb-4">
              <span className="shimmer-text text-3xl font-bold tracking-widest" style={{ fontFamily: "Georgia, serif" }}>
                PB Academy
              </span>
              <p style={{ color: "#ff69b4", letterSpacing: "0.3em", fontSize: "0.65rem" }} className="uppercase mt-1">
                Beauty &amp; Wellness
              </p>
            </div>
            <div className="glow-divider mb-4" style={{ width: "60px" }} />
            <p className="text-sm leading-relaxed" style={{ color: "#9ca3af" }}>
              Your destination for premium beauty treatments, professional training, and a complete makeover experience.
            </p>
          </div>
          {/* Quick Links */}
          <div className="footer-col">
            <h3 className="section-title">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href} className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                    {/* compact lid */}
                    <rect x="3" y="2" width="18" height="8" rx="3" fill="#ff69b4"/>
                    {/* lid shine */}
                    <rect x="6" y="4" width="12" height="2.5" rx="1.2" fill="#ffb6c1" opacity="0.55"/>
                    {/* hinge */}
                    <rect x="10" y="9.5" width="4" height="2" rx="1" fill="#be185d"/>
                    {/* compact base */}
                    <rect x="3" y="11" width="18" height="11" rx="3" fill="#ff1493"/>
                    {/* powder puff */}
                    <ellipse cx="12" cy="16.5" rx="6" ry="4" fill="#ffb6c1" opacity="0.85"/>
                    <ellipse cx="12" cy="16.5" rx="3.5" ry="2.2" fill="#fff" opacity="0.2"/>
                  </svg>
                  <Link href={link.href} className="luxury-link text-sm font-medium">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Services */}
          <div className="footer-col">
            <h3 className="section-title">Our Services</h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span style={{ color: "#ff69b4", fontSize: "0.6rem" }}>◆</span>
                  <span className="text-sm font-medium" style={{ color: "#9ca3af" }}>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Contact */}
          <div className="footer-col">
            <h3 className="section-title">Contact Us</h3>
            <ul className="space-y-3 text-sm" style={{ color: "#9ca3af" }}>
              <li className="flex items-start gap-2">
                <span style={{ color: "#ff1493" }}>📍</span>
                <span>New Baneshwor, Kathmandu, Nepal</span>
              </li>
              <li className="flex items-center gap-2">
                <span style={{ color: "#ff1493" }}>📞</span>
                <a href="tel:+919876543210" className="luxury-link">+977-9705595555</a>
              </li>
              <li className="flex items-center gap-2">
                <span style={{ color: "#ff1493" }}>✉️</span>
                <a href="mailto:info@pbacademy.com" className="luxury-link">pbacademynepal@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <span style={{ color: "#ff1493" }}>🕐</span>
                <span>Mon – Sat: 9:00 AM – 7:00 PM</span>
              </li>
            </ul>
            {/* Social Icons */}
            <div className="flex gap-3 mt-6">
              <a href="#" aria-label="Instagram" className="social-btn">
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.975.975 1.246 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.975.975-2.242 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.975-.975-1.246-2.242-1.308-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608C4.516 2.497 5.783 2.226 7.149 2.163 8.415 2.105 8.795 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.197.157 3.355.673 2.014 2.014.673 3.355.157 5.197.072 7.052.013 8.332 0 8.741 0 12c0 3.259.013 3.668.072 4.948.085 1.855.601 3.697 1.942 5.038 1.341 1.341 3.183 1.857 5.038 1.942C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.855-.085 3.697-.601 5.038-1.942 1.341-1.341 1.857-3.183 1.942-5.038.059-1.28.072-1.689.072-4.948s-.013-3.668-.072-4.948c-.085-1.855-.601-3.697-1.942-5.038C20.645.673 18.803.157 16.948.072 15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
              </a>
              <a href="#" aria-label="Facebook" className="social-btn" style={{ animationDelay: "0.4s" }}>
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>
              </a>
              <a href="#" aria-label="YouTube" className="social-btn" style={{ animationDelay: "0.8s" }}>
                <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>
        </div>
        {/* Bottom Bar */}
        <div className="glow-divider" />
        <div
          className="py-5 text-center text-xs tracking-widest uppercase"
          style={{ color: "#9ca3af", background: "rgba(0,0,0,0.6)" }}>
          © 2024{" "}
          <span className="shimmer-text font-semibold">PB Academy</span>
          {" "}· All Rights Reserved · Crafted with{" "}
          <span style={{ color: "#ff1493" }}>♥</span>
        </div>
      </footer>
    </>
  );
}
