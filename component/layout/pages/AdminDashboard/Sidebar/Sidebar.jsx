"use client";
import { LogOut } from "lucide-react";
import { navItems } from "../data/adminData";

export default function Sidebar({ active, setActive, sidebarOpen, setSidebarOpen, profile }) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#050505] border-r border-neutral-800 flex flex-col transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}
    >
      <div className="p-6 border-b border-neutral-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-pink-400 flex items-center justify-center text-black font-bold text-lg">
            {profile?.name?.charAt(0).toUpperCase() || "A"}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{profile?.name || "Admin"}</p>
            <p className="text-xs text-neutral-500">{profile?.email || "Administrator"}</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {navItems.map(({ label, icon: Icon, id }) => (
          <button
            key={id}
            onClick={() => { setActive(id); setSidebarOpen(false); }}
            className={`flex items-center gap-3 px-4 py-3 text-sm text-left transition w-full
              ${active === id ? "bg-pink-400 text-black font-semibold" : "text-neutral-400 hover:text-pink-400 hover:bg-neutral-900"}`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-neutral-800">
        <button className="flex items-center gap-3 px-4 py-3 text-sm text-neutral-500 hover:text-pink-400 transition w-full">
          <LogOut size={16} />
          Log Out
        </button>
      </div>
    </aside>
  );
}
