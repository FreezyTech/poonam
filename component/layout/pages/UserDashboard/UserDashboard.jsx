"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  User,
  BookOpen,
  Calendar,
  Award,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Clock,
  CheckCircle,
  Star,
} from "lucide-react";

const enrolledCourses = [
  { title: "Makeup Artistry", image: "/Courses/1.webp", progress: 75, nextClass: "Mon, 10 Jul · 10:00 AM", status: "In Progress" },
  { title: "Nail Art Certification", image: "/Courses/2.webp", progress: 40, nextClass: "Wed, 12 Jul · 2:00 PM", status: "In Progress" },
  { title: "Lashes Extension", image: "/Courses/3.webp", progress: 100, nextClass: "Completed", status: "Completed" },
];

const appointments = [
  { service: "Hair Styling Consultation", date: "10 Jul 2025", time: "11:00 AM", status: "Confirmed" },
  { service: "Skin Therapy Session", date: "14 Jul 2025", time: "3:00 PM", status: "Pending" },
  { service: "Makeup Trial", date: "18 Jul 2025", time: "1:00 PM", status: "Confirmed" },
];

const certificates = [
  { title: "Lashes Extension", issued: "June 2025", grade: "Distinction" },
];

const navItems = [
  { label: "Overview", icon: User, id: "overview" },
  { label: "My Courses", icon: BookOpen, id: "courses" },
  { label: "Appointments", icon: Calendar, id: "appointments" },
  { label: "Certificates", icon: Award, id: "certificates" },
  { label: "Settings", icon: Settings, id: "settings" },
];

export default function UserDashboard() {
  const [active, setActive] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-[#d8c3a5] font-serif flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#050505] border-r border-neutral-800 flex flex-col transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:static lg:flex`}
      >
        {/* Profile */}
        <div className="p-6 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-pink-400 flex items-center justify-center text-black font-bold text-lg">
              P
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Priya Sharma</p>
              <p className="text-xs text-neutral-500">Student · Batch 2025</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 flex flex-col gap-1">
          {navItems.map(({ label, icon: Icon, id }) => (
            <button
              key={id}
              onClick={() => { setActive(id); setSidebarOpen(false); }}
              className={`flex items-center gap-3 px-4 py-3 text-sm text-left transition w-full
                ${active === id
                  ? "bg-pink-400 text-black font-semibold"
                  : "text-neutral-400 hover:text-pink-400 hover:bg-neutral-900"
                }`}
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

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="sticky top-0 z-20 bg-black border-b border-neutral-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden text-pink-400"
              onClick={() => setSidebarOpen(true)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <p className="uppercase tracking-[0.3em] text-xs text-neutral-500">
              {navItems.find((n) => n.id === active)?.label}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-neutral-400 hover:text-pink-400 transition">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-pink-400 rounded-full" />
            </button>
            <Link href="/Appoinment" className="bg-pink-400 text-black px-4 py-2 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
              Book Now
            </Link>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">

          {/* OVERVIEW */}
          {active === "overview" && (
            <div className="space-y-10">
              <div>
                <h1 className="text-4xl md:text-5xl italic font-light text-pink-400">
                  Welcome back, Priya
                </h1>
                <p className="text-neutral-500 text-sm mt-2">Here's what's happening with your learning journey.</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Enrolled Courses", value: "3", icon: BookOpen },
                  { label: "Completed", value: "1", icon: CheckCircle },
                  { label: "Appointments", value: "3", icon: Calendar },
                  { label: "Certificates", value: "1", icon: Award },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="bg-[#050505] border border-neutral-800 p-5 flex flex-col gap-3">
                    <Icon size={18} className="text-pink-400" />
                    <p className="text-3xl font-light text-white">{value}</p>
                    <p className="text-xs text-neutral-500 uppercase tracking-widest">{label}</p>
                  </div>
                ))}
              </div>

              {/* Active courses preview */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <p className="uppercase tracking-[0.3em] text-xs text-neutral-500">Active Courses</p>
                  <button onClick={() => setActive("courses")} className="text-xs text-pink-400 flex items-center gap-1 hover:underline">
                    View all <ChevronRight size={12} />
                  </button>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {enrolledCourses.filter(c => c.status !== "Completed").map((course) => (
                    <CourseCard key={course.title} course={course} />
                  ))}
                </div>
              </div>

              {/* Upcoming appointments */}
              <div>
                <div className="flex items-center justify-between mb-5">
                  <p className="uppercase tracking-[0.3em] text-xs text-neutral-500">Upcoming Appointments</p>
                  <button onClick={() => setActive("appointments")} className="text-xs text-pink-400 flex items-center gap-1 hover:underline">
                    View all <ChevronRight size={12} />
                  </button>
                </div>
                <div className="flex flex-col border border-neutral-800 divide-y divide-neutral-800">
                  {appointments.slice(0, 2).map((apt) => (
                    <AppointmentRow key={apt.service} apt={apt} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MY COURSES */}
          {active === "courses" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl italic font-light text-pink-400">My Courses</h2>
                <p className="text-neutral-500 text-sm mt-2">Track your progress across all enrolled programs.</p>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {enrolledCourses.map((course) => (
                  <CourseCard key={course.title} course={course} />
                ))}
              </div>
            </div>
          )}

          {/* APPOINTMENTS */}
          {active === "appointments" && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <h2 className="text-4xl italic font-light text-pink-400">Appointments</h2>
                  <p className="text-neutral-500 text-sm mt-2">Manage your upcoming sessions and bookings.</p>
                </div>
                <Link href="/Appoinment" className="w-fit bg-pink-400 text-black px-6 py-3 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
                  + Book New
                </Link>
              </div>
              <div className="flex flex-col border border-neutral-800 divide-y divide-neutral-800">
                {appointments.map((apt) => (
                  <AppointmentRow key={apt.service} apt={apt} />
                ))}
              </div>
            </div>
          )}

          {/* CERTIFICATES */}
          {active === "certificates" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl italic font-light text-pink-400">Certificates</h2>
                <p className="text-neutral-500 text-sm mt-2">Your earned certifications from completed programs.</p>
              </div>
              {certificates.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {certificates.map((cert) => (
                    <div key={cert.title} className="bg-[#050505] border border-neutral-800 p-8 flex flex-col gap-4">
                      <Award size={32} className="text-pink-400" />
                      <div>
                        <h3 className="text-xl font-semibold text-white">{cert.title}</h3>
                        <p className="text-xs text-neutral-500 mt-1 uppercase tracking-widest">Issued · {cert.issued}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Star size={14} className="text-pink-400 fill-pink-400" />
                        <span className="text-sm text-pink-400">{cert.grade}</span>
                      </div>
                      <button className="mt-2 w-fit border border-pink-400 text-pink-400 px-5 py-2 text-xs uppercase tracking-widest hover:bg-pink-400 hover:text-black transition">
                        Download PDF
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="border border-neutral-800 p-16 text-center text-neutral-500 text-sm">
                  No certificates yet. Complete a course to earn your first certificate.
                </div>
              )}
            </div>
          )}

          {/* SETTINGS */}
          {active === "settings" && (
            <div className="space-y-8 max-w-xl">
              <div>
                <h2 className="text-4xl italic font-light text-pink-400">Settings</h2>
                <p className="text-neutral-500 text-sm mt-2">Manage your profile and preferences.</p>
              </div>
              <div className="bg-[#050505] border border-neutral-800 p-8 space-y-6">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-pink-400 flex items-center justify-center text-black font-bold text-2xl">
                    P
                  </div>
                  <button className="text-xs text-pink-400 border border-pink-400 px-4 py-2 uppercase tracking-widest hover:bg-pink-400 hover:text-black transition">
                    Change Photo
                  </button>
                </div>
                {[
                  { label: "Full Name", value: "Priya Sharma" },
                  { label: "Email", value: "priya@example.com" },
                  { label: "Phone", value: "+91 98765 43210" },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <label className="text-xs uppercase tracking-widest text-neutral-500 block mb-2">{label}</label>
                    <input
                      defaultValue={value}
                      className="w-full bg-black border border-neutral-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-pink-400 transition"
                    />
                  </div>
                ))}
                <button className="bg-pink-400 text-black px-8 py-3 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
                  Save Changes
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

function CourseCard({ course }) {
  return (
    <div className="bg-[#050505] border border-neutral-800 group hover:border-pink-400 transition overflow-hidden">
      <div className="relative h-44">
        <Image src={course.image} alt={course.title} fill className="object-cover grayscale-[20%] group-hover:grayscale-0 transition" />
        <span className={`absolute top-3 right-3 text-xs px-3 py-1 uppercase tracking-widest font-semibold
          ${course.status === "Completed" ? "bg-green-500 text-black" : "bg-pink-400 text-black"}`}>
          {course.status}
        </span>
      </div>
      <div className="p-5 space-y-3">
        <h3 className="text-base font-semibold text-white">{course.title}</h3>
        <div>
          <div className="flex justify-between text-xs text-neutral-500 mb-1">
            <span>Progress</span>
            <span>{course.progress}%</span>
          </div>
          <div className="w-full bg-neutral-800 h-1">
            <div className="bg-pink-400 h-1 transition-all" style={{ width: `${course.progress}%` }} />
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-neutral-500">
          <Clock size={12} />
          <span>{course.nextClass}</span>
        </div>
      </div>
    </div>
  );
}

function AppointmentRow({ apt }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-5 py-4 hover:bg-neutral-900 transition">
      <div>
        <p className="text-sm text-white font-medium">{apt.service}</p>
        <p className="text-xs text-neutral-500 mt-1">{apt.date} · {apt.time}</p>
      </div>
      <span className={`text-xs px-3 py-1 uppercase tracking-widest w-fit
        ${apt.status === "Confirmed" ? "bg-green-500/10 text-green-400 border border-green-500/30" : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/30"}`}>
        {apt.status}
      </span>
    </div>
  );
}
