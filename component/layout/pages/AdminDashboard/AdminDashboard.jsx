"use client";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { stats, students, courses, appointments, messages, galleryImages, galleryCategories } from "./data/adminData";
import Sidebar from "./Sidebar/Sidebar";
import Header from "./Header/Header";
import StatsCard from "./StatsCard/StatsCard";
import StudentRow from "./StudentRow/StudentRow";
import AppointmentRow from "./Appoinment/AppointmentRow";
import CourseCard from "./CourseCard/CourseCard";
import GallerySection from "./GalleryCard/GalleryCard";
import MessageCard from "./MessageCard/MessageCard";
import AddCourseModal from "./Modals/AddCourseModal";
import EditCourseModal from "./Modals/EditCourseModal";
import AddStudentModal from "./Modals/AddStudentModal";
import ReplyModal from "./Modals/ReplyModal";
import Services from "./Services/Services";
export default function AdminDashboard() {
  const [active, setActive] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [studentList, setStudentList] = useState(students);
  const [courseList, setCourseList] = useState(courses);
  const [appointmentList, setAppointmentList] = useState(appointments);
  const [messageList, setMessageList] = useState(messages);
  const [galleryList, setGalleryList] = useState(galleryImages);
  const [uploadCategory, setUploadCategory] = useState("Makeup");
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [aptSearch, setAptSearch] = useState("");
  const [aptFilter, setAptFilter] = useState("All");
  const [studentSearch, setStudentSearch] = useState("");
  const [studentFilter, setStudentFilter] = useState("All");
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudent, setNewStudent] = useState({ name: "", course: "", joined: "", status: "Active" });
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: "", image: "", students: 0, duration: "", status: "Active", description: "" });
  const [editCourse, setEditCourse] = useState(null);
  const [replyTo, setReplyTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [profile, setProfile] = useState({ name: "Admin", email: "admin@academy.com", academy: "Poonam's Academy", password: "", confirm: "" });
  const [profileSaved, setProfileSaved] = useState(false);
  function handleProfileSave(e) {
    e.preventDefault();
    if (profile.password && profile.password !== profile.confirm) return alert("Passwords do not match.");
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  }
  function handleAddCourse(e) {
    e.preventDefault();
    if (!newCourse.title || !newCourse.duration) return;
    setCourseList((prev) => [{ ...newCourse, students: Number(newCourse.students) }, ...prev]);
    setNewCourse({ title: "", image: "", students: 0, duration: "", status: "Active", description: "" });
    setShowAddCourse(false);
  }
  function handleEditCourse(e) {
    e.preventDefault();
    setCourseList((prev) => prev.map((c) => c.title === editCourse._original ? { ...editCourse } : c));
    setEditCourse(null);
  }
  function handleAddStudent(e) {
    e.preventDefault();
    if (!newStudent.name || !newStudent.course || !newStudent.joined) return;
    setStudentList((prev) => [{ ...newStudent }, ...prev]);
    setNewStudent({ name: "", course: "", joined: "", status: "Active" });
    setShowAddStudent(false);
  }
  function handleSendReply() {
    if (!replyText.trim()) return;
    const newReply = { text: replyText.trim(), time: "Just now" };
    setMessageList((prev) => prev.map((m) => m.name === replyTo.name ? { ...m, replies: [...m.replies, newReply] } : m));
    setReplyTo((prev) => ({ ...prev, replies: [...prev.replies, newReply] }));
    setReplyText("");
  }
  return (
    <div className="min-h-screen bg-black text-[#d8c3a5] font-serif flex">
      <Sidebar active={active} setActive={setActive} sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} profile={profile} />
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
      <div className="flex-1 flex flex-col min-w-0">
        <Header active={active} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 p-4 sm:p-6 md:p-10 overflow-y-auto">
          {/* OVERVIEW */}
          {active === "overview" && (
            <div className="space-y-10">
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl italic font-light text-pink-400">Admin Dashboard</h1>
                <p className="text-neutral-500 text-sm mt-2">Welcome back. Here's your academy at a glance.</p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {stats.map((s) => <StatsCard key={s.label} {...s} />)}
              </div>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <p className="uppercase tracking-[0.3em] text-xs text-neutral-500">Recent Students</p>
                  <button onClick={() => setActive("students")} className="text-xs text-pink-400 flex items-center gap-1 hover:underline">
                    View all <ChevronRight size={12} />
                  </button>
                </div>
                <div className="flex flex-col border border-neutral-800 divide-y divide-neutral-800">
                  {studentList.slice(0, 3).map((s) => <StudentRow key={s.name} student={s} />)}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-5">
                  <p className="uppercase tracking-[0.3em] text-xs text-neutral-500">Upcoming Appointments</p>
                  <button onClick={() => setActive("appointments")} className="text-xs text-pink-400 flex items-center gap-1 hover:underline">
                    View all <ChevronRight size={12} />
                  </button>
                </div>
                <div className="flex flex-col border border-neutral-800 divide-y divide-neutral-800">
                  {appointmentList.slice(0, 2).map((apt) => <AppointmentRow key={apt.name} apt={apt} />)}
                </div>
              </div>
            </div>
          )}
          {/* STUDENTS */}
          {active === "students" && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
                <div>
                  <h2 className="text-3xl sm:text-4xl italic font-light text-pink-400">Students</h2>
                  <p className="text-neutral-500 text-sm mt-2">Manage all enrolled students.</p>
                </div>
                <button onClick={() => setShowAddStudent(true)} className="w-fit bg-pink-400 text-black px-6 py-3 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
                  + Add Student
                </button>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Search by name or course..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                  className="flex-1 bg-neutral-900 border border-neutral-800 text-white text-xs px-4 py-2 placeholder-neutral-600 focus:outline-none focus:border-pink-400"
                />
                {["All", "Active", "Completed", "Pending"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStudentFilter(s)}
                    className={`text-xs px-4 py-2 uppercase tracking-widest border transition ${
                      studentFilter === s
                        ? "bg-pink-400 text-black border-pink-400"
                        : "border-neutral-700 text-neutral-400 hover:border-pink-400 hover:text-pink-400"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex flex-col border border-neutral-800 divide-y divide-neutral-800">
                {studentList
                  .filter((s) =>
                    (studentFilter === "All" || s.status === studentFilter) &&
                    (s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
                      s.course.toLowerCase().includes(studentSearch.toLowerCase()))
                  )
                  .map((s) => (
                    <StudentRow key={s.name} student={s} actions onDelete={(name) => setStudentList((prev) => prev.filter((x) => x.name !== name))} />
                  ))}
              </div>
            </div>
          )}
          {/* COURSES */}
          {active === "courses" && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
                <div>
                  <h2 className="text-3xl sm:text-4xl italic font-light text-pink-400">Courses</h2>
                  <p className="text-neutral-500 text-sm mt-2">Manage your academy's course offerings.</p>
                </div>
                <button onClick={() => setShowAddCourse(true)} className="w-fit bg-pink-400 text-black px-6 py-3 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
                  + Add Course
                </button>
              </div>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {courseList.map((course) => (
                  <CourseCard
                    key={course.title}
                    course={course}
                    onEdit={(c) => setEditCourse({ ...c, _original: c.title })}
                    onDelete={(title) => setCourseList((prev) => prev.filter((c) => c.title !== title))}
                  />
                ))}
              </div>
            </div>
          )}
          {/* APPOINTMENTS */}
          {active === "appointments" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl italic font-light text-pink-400">Appointments</h2>
                <p className="text-neutral-500 text-sm mt-2">View and manage all student bookings.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Search by name or service..."
                  value={aptSearch}
                  onChange={(e) => setAptSearch(e.target.value)}
                  className="flex-1 bg-neutral-900 border border-neutral-800 text-white text-xs px-4 py-2 placeholder-neutral-600 focus:outline-none focus:border-pink-400"
                />
                {["All", "Pending", "Confirmed", "Rejected"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setAptFilter(s)}
                    className={`text-xs px-4 py-2 uppercase tracking-widest border transition ${
                      aptFilter === s
                        ? "bg-pink-400 text-black border-pink-400"
                        : "border-neutral-700 text-neutral-400 hover:border-pink-400 hover:text-pink-400"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <div className="flex flex-col border border-neutral-800 divide-y divide-neutral-800">
                {appointmentList
                  .filter((apt) =>
                    (aptFilter === "All" || apt.status === aptFilter) &&
                    (apt.name.toLowerCase().includes(aptSearch.toLowerCase()) ||
                      apt.service.toLowerCase().includes(aptSearch.toLowerCase()))
                  )
                  .map((apt) => (
                  <AppointmentRow
                    key={apt.name + apt.date}
                    apt={apt}
                    actions
                    onConfirm={(name) => setAppointmentList((prev) => prev.map((a) => a.name === name ? { ...a, status: "Confirmed" } : a))}
                    onReject={(name) => setAppointmentList((prev) => prev.map((a) => a.name === name ? { ...a, status: "Rejected" } : a))}
                    onDelete={(name) => setAppointmentList((prev) => prev.filter((a) => a.name !== name))}
                  />
                ))}
              </div>
            </div>
          )}
          {/* SERVICES */}
          {active === "services" && <Services />}
          {/* GALLERY */}
          {active === "gallery" && (
            <GallerySection
              galleryList={galleryList}
              setGalleryList={setGalleryList}
              uploadCategory={uploadCategory}
              setUploadCategory={setUploadCategory}
              galleryFilter={galleryFilter}
              setGalleryFilter={setGalleryFilter}
            />
          )}
          {/* SETTINGS */}
          {active === "settings" && (
            <div className="space-y-8 max-w-xl">
              <div>
                <h2 className="text-4xl italic font-light text-pink-400">Profile Settings</h2>
                <p className="text-neutral-500 text-sm mt-2">Update your admin profile and credentials.</p>
              </div>
              <form onSubmit={handleProfileSave} className="space-y-5">
                <div className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-pink-400 flex items-center justify-center text-black font-bold text-2xl shrink-0">
                    {profile.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{profile.name}</p>
                    <p className="text-neutral-500 text-xs">{profile.email}</p>
                  </div>
                </div>
                {[["Full Name", "name", "text"], ["Email Address", "email", "email"], ["Academy Name", "academy", "text"]].map(([label, key, type]) => (
                  <div key={key}>
                    <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-1">{label}</label>
                    <input
                      type={type}
                      value={profile[key]}
                      onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))}
                      className="w-full bg-neutral-900 border border-neutral-800 text-white text-sm px-4 py-2 focus:outline-none focus:border-pink-400"
                    />
                  </div>
                ))}
                <div className="border-t border-neutral-800 pt-5 space-y-4">
                  <p className="text-xs uppercase tracking-widest text-neutral-500">Change Password</p>
                  {[["New Password", "password"], ["Confirm Password", "confirm"]].map(([label, key]) => (
                    <div key={key}>
                      <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-1">{label}</label>
                      <input
                        type="password"
                        placeholder="Leave blank to keep current"
                        value={profile[key]}
                        onChange={(e) => setProfile((p) => ({ ...p, [key]: e.target.value }))}
                        className="w-full bg-neutral-900 border border-neutral-800 text-white text-sm px-4 py-2 placeholder-neutral-700 focus:outline-none focus:border-pink-400"
                      />
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <button type="submit" className="bg-pink-400 text-black px-6 py-2 text-xs uppercase tracking-widest hover:bg-pink-500 transition">
                    Save Changes
                  </button>
                  {profileSaved && <span className="text-xs text-green-400">Changes saved successfully.</span>}
                </div>
              </form>
            </div>
          )}
          {/* MESSAGES */}
          {active === "messages" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl italic font-light text-pink-400">Messages</h2>
                <p className="text-neutral-500 text-sm mt-2">Student inquiries and contact submissions.</p>
              </div>
              <div className="flex flex-col border border-neutral-800 divide-y divide-neutral-800">
                {messageList.map((msg) => (
                  <MessageCard
                    key={msg.name}
                    msg={msg}
                    onReply={(m) => { setReplyTo(m); setReplyText(""); setMessageList((prev) => prev.map((x) => x.name === m.name ? { ...x, read: true } : x)); }}
                    onDelete={(name) => setMessageList((prev) => prev.filter((m) => m.name !== name))}
                  />
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
      {showAddCourse && (
        <AddCourseModal newCourse={newCourse} setNewCourse={setNewCourse} onSubmit={handleAddCourse} onClose={() => setShowAddCourse(false)} />
      )}
      {editCourse && (
        <EditCourseModal editCourse={editCourse} setEditCourse={setEditCourse} onSubmit={handleEditCourse} onClose={() => setEditCourse(null)} />
      )}
      {replyTo && (
        <ReplyModal replyTo={replyTo} setReplyTo={setReplyTo} replyText={replyText} setReplyText={setReplyText} onSend={handleSendReply} />
      )}
      {showAddStudent && (
        <AddStudentModal newStudent={newStudent} setNewStudent={setNewStudent} onSubmit={handleAddStudent} onClose={() => setShowAddStudent(false)} />
      )}
    </div>
  );
}
