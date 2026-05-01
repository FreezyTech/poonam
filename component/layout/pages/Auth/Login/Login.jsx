"use client";
import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to backend
    console.log("Login:", form);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-zinc-900 rounded-2xl p-8 shadow-lg border border-zinc-800">
        <h2 className="text-3xl font-bold text-white mb-1">Welcome Back</h2>
        <p className="text-gray-400 text-sm mb-6">
          Don&apos;t have an account?{" "}
          <Link href="/Auth?tab=signup" className="text-pink-500 hover:underline">
            Sign up
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            className="bg-zinc-800 text-white placeholder-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full bg-zinc-800 text-white placeholder-gray-500 rounded-lg px-4 py-3 pr-11 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-500"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <div className="text-right">
            <Link href="/Auth?tab=forgot" className="text-sm text-pink-500 hover:underline">
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className="bg-pink-500 hover:bg-pink-400 text-black font-semibold py-3 rounded-full transition-colors duration-200 mt-2"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}
