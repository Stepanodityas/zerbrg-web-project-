"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/header";

export default function SignUpPage() {
  const [email, setEmail] = useState("abdulah123@gmail.com");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Password dan Confirm password tidak cocok.");
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-[#060B19] text-white font-sans relative flex flex-col justify-between overflow-hidden">
      {/* Dekorasi garis latar belakang */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 70% 50%, #1B79F5 0%, transparent 60%)",
        }}
      />

      {/* Alert Berhasil Daftar */}
      {success && (
        <div className="fixed top-24 right-4 md:right-8 z-50 max-w-sm w-full bg-[#0B122E] border-l-4 border-emerald-500 text-white p-4 rounded-xl shadow-2xl flex items-start justify-between gap-4">
          <div>
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2 py-0.5 rounded">
              REGISTRASI BERHASIL
            </span>
            <p className="text-sm font-semibold mt-1">
              Akun {email} berhasil dibuat!
            </p>
          </div>
          <button
            onClick={() => setSuccess(false)}
            className="text-gray-400 hover:text-white text-sm font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Navbar */}
      <div className="relative z-10">
        <Header />
      </div>

      {/* Form Card Tengah */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-[#0B122E] border border-[#1B79F5] rounded-xl p-8 md:p-10 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#38BDF8] mb-2">
              Zer<span className="text-[#2B7FFF]">brg</span>
            </h1>
            <p className="text-xs text-gray-400">
              Please enter your e-mail and password
            </p>
          </div>

          {error && (
            <div className="mb-4 bg-red-500/15 border border-red-500/50 text-red-400 text-xs px-3.5 py-2.5 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                E-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="abdulah123@gmail.com"
                className="w-full bg-[#0B1742]/70 border border-blue-900/70 focus:border-[#2B7FFF] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-[#0B1742]/70 border border-blue-900/70 focus:border-[#2B7FFF] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Confirm password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-[#0B1742]/70 border border-blue-900/70 focus:border-[#2B7FFF] rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition-colors"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-[#2B7FFF] hover:bg-[#1B65D5] text-white font-semibold py-2.5 rounded-lg text-sm transition-colors cursor-pointer"
              >
                Sign up
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer Minimalis sesuai Desain */}
      <footer className="relative z-10 w-full px-8 py-6">
        <div className="container mx-auto flex items-center gap-4 text-xs font-medium text-gray-300">
          <Link href="#" className="hover:text-white transition-colors">
            Terms of service
          </Link>
          <span className="h-4 w-[1px] bg-gray-500" aria-hidden="true" />
          <Link href="/support" className="hover:text-white transition-colors">
            Get Help
          </Link>
        </div>
      </footer>
    </div>
  );
}