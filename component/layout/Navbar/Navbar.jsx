"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/Courses" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/Aboutus" },
  { label: "Gallery", href: "/Gallery" },
  { label: "Blog", href: "/Blog" },
  { label: "Contact", href: "/Contact" },
];
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="bg-black shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-1 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/Logo/Poonam Logo.png"
            alt="PB Academy"
            width={150}
            height={70}
            className="object-contain h-16 w-auto"
          />
        </Link>
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-7">
          <ul className="flex gap-7 items-center">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-300 font-medium hover:text-pink-500 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          {/* Book Button */}
          <Link
            href="/Appoinment"
            className="bg-pink-500 text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-pink-400 transition-colors duration-200"
          >
            Book Now
          </Link>
          {/* Profile Button */}
          <Link
            href="/login"
            className="w-11 h-11 rounded-full border-2 border-pink-500 hover:scale-105 transition-transform duration-200 flex items-center justify-center bg-gray-800"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </Link>
        </div>
        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-pink-500 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden bg-black border-t border-pink-500 px-4 pb-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block text-gray-300 font-medium hover:text-pink-500 transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}

          {/* Mobile Buttons */}
          <div className="flex items-center gap-4 mt-2">
            <Link
              href="/booking"
              className="inline-block bg-pink-500 text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-pink-400 transition-colors duration-200"
              onClick={() => setMenuOpen(false)}
            >
              Book Now
            </Link>

            {/* Mobile Profile */}
            <Link
              href="/Login"
              onClick={() => setMenuOpen(false)}
              className="w-11 h-11 rounded-full border-2 border-pink-500 flex items-center justify-center bg-gray-800"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </Link>
          </div>
        </ul>
      )}
    </nav>
  );
}