"use client";
import { Bell, Search } from "lucide-react";
import { navItems } from "../data/adminData";

export default function Header({ active, setSidebarOpen }) {
  return (
    <header className="sticky top-0 z-20 bg-black border-b border-neutral-800 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-4 shrink-0">
        <button className="lg:hidden text-pink-400" onClick={() => setSidebarOpen(true)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <p className="uppercase tracking-[0.3em] text-xs text-neutral-500">
          {navItems.find((n) => n.id === active)?.label}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative hidden sm:flex items-center">
          <Search size={13} className="absolute left-3 text-neutral-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-neutral-900 border border-neutral-800 text-white text-xs pl-8 pr-4 py-2 w-48 placeholder-neutral-600 focus:outline-none focus:border-pink-400"
          />
        </div>
        <button className="relative text-neutral-400 hover:text-pink-400 transition">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-pink-400 rounded-full" />
        </button>
      </div>
    </header>
  );
}
