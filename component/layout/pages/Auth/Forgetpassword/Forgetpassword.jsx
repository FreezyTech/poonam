"use client";
import { useState } from "react";
import Link from "next/link";

export default function Forgetpassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect to backend
    console.log("Reset password for:", email);
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-zinc-900 rounded-2xl p-8 shadow-lg border border-zinc-800">
        <h2 className="text-3xl font-bold text-white mb-1">Forgot Password</h2>
        <p className="text-gray-400 text-sm mb-6">
          Enter your email and we&apos;ll send you a reset link.
        </p>

        {sent ? (
          <div className="text-center">
            <p className="text-green-400 mb-4">Reset link sent! Check your inbox.</p>
            <Link href="/Auth" className="text-pink-500 hover:underline text-sm">
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-zinc-800 text-white placeholder-gray-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />

            <button
              type="submit"
              className="bg-pink-500 hover:bg-pink-400 text-black font-semibold py-3 rounded-full transition-colors duration-200 mt-2"
            >
              Send Reset Link
            </button>

            <p className="text-center text-sm text-gray-400">
              Remember your password?{" "}
              <Link href="/Auth" className="text-pink-500 hover:underline">
                Log in
              </Link>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
