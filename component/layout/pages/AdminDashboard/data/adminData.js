import { Users, BookOpen, Calendar, MessageSquare, LayoutDashboard, ImageIcon, Settings, Scissors } from "lucide-react";

export const stats = [
  { label: "Total Students", value: "128", icon: Users },
  { label: "Active Courses", value: "8", icon: BookOpen },
  { label: "Appointments", value: "24", icon: Calendar },
  { label: "Messages", value: "12", icon: MessageSquare },
];

export const students = [
  { name: "Priya Sharma", course: "Makeup Artistry", joined: "Jan 2025", status: "Active" },
  { name: "Riya Mehta", course: "Nail Art Certification", joined: "Feb 2025", status: "Active" },
  { name: "Sneha Patel", course: "Lashes Extension", joined: "Mar 2025", status: "Completed" },
  { name: "Anjali Singh", course: "Hair Styling", joined: "Apr 2025", status: "Active" },
  { name: "Kavya Nair", course: "Skin Therapy", joined: "May 2025", status: "Pending" },
];

export const courses = [
  { title: "Makeup Artistry", image: "/Courses/1.webp", students: 32, duration: "3 Months", status: "Active", description: "Master the art of professional makeup from basics to advanced techniques." },
  { title: "Nail Art Certification", image: "/Courses/2.webp", students: 18, duration: "6 Weeks", status: "Active", description: "Learn creative nail art designs and professional nail care skills." },
  { title: "Lashes Extension", image: "/Courses/3.webp", students: 25, duration: "4 Weeks", status: "Active", description: "Professional lash extension techniques for a flawless finish." },
  { title: "Hair Styling", image: "/Courses/4.webp", students: 20, duration: "2 Months", status: "Active", description: "Comprehensive hair styling including cuts, color, and treatments." },
  { title: "Skin Therapy", image: "/Courses/5.webp", students: 15, duration: "6 Weeks", status: "Draft", description: "Advanced skin care and therapy techniques for all skin types." },
  { title: "Bridal Makeup", image: "/Courses/6.webp", students: 18, duration: "1 Month", status: "Active", description: "Specialized bridal makeup for weddings and special occasions." },
];

export const appointments = [
  { name: "Priya Sharma", service: "Hair Styling Consultation", date: "10 Jul 2025", time: "11:00 AM", status: "Confirmed" },
  { name: "Riya Mehta", service: "Skin Therapy Session", date: "12 Jul 2025", time: "3:00 PM", status: "Pending" },
  { name: "Sneha Patel", service: "Makeup Trial", date: "14 Jul 2025", time: "1:00 PM", status: "Confirmed" },
  { name: "Anjali Singh", service: "Nail Art Session", date: "16 Jul 2025", time: "10:00 AM", status: "Pending" },
];

export const messages = [
  { name: "Priya Sharma", subject: "Course schedule query", time: "2h ago", read: false, replies: [] },
  { name: "Riya Mehta", subject: "Certificate request", time: "5h ago", read: false, replies: [] },
  { name: "Sneha Patel", subject: "Appointment rescheduling", time: "1d ago", read: true, replies: [] },
  { name: "Anjali Singh", subject: "Payment confirmation", time: "2d ago", read: true, replies: [] },
];

export const galleryImages = [
  { src: "/banner/1.PNG", category: "Makeup" },
  { src: "/banner/2.PNG", category: "Skin" },
  { src: "/banner/3.PNG", category: "Bridal" },
  { src: "/banner/4.PNG", category: "Hair" },
  { src: "/banner/5.PNG", category: "Nails" },
  { src: "/banner/6.PNG", category: "Makeup" },
];

export const galleryCategories = ["Makeup", "Skin", "Bridal", "Hair", "Nails"];

export const navItems = [
  { label: "Overview", icon: LayoutDashboard, id: "overview" },
  { label: "Students", icon: Users, id: "students" },
  { label: "Courses", icon: BookOpen, id: "courses" },
  { label: "Appointments", icon: Calendar, id: "appointments" },
  { label: "Services", icon: Scissors, id: "services" },
  { label: "Gallery", icon: ImageIcon, id: "gallery" },
  { label: "Messages", icon: MessageSquare, id: "messages" },
  { label: "Settings", icon: Settings, id: "settings" },
];
