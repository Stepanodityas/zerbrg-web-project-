"use client";

import Link from "next/link";
import { useState } from "react";
import Header from "@/components/header";

export default function LoginPage() {
  const [email, setEmail] = useState("abdullah123@gmail.com");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Tambahkan logika autentikasi Anda di sini
    console.log("Login dengan:", { email, password });
  };

  return (
    <div className="min-h-screen bg-[#060B19] text-white font-sans relative flex flex-col justify-between overflow-hidden">
      {/* Dekorasi garis latar belakang */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, #1B79F5 0%, transparent 60%)",
        }}
      />

      {/* Navbar */}
      <div className="relative z-10">
        <Header />
      </div>

      {/* Form Card Tengah */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-[#0B122E] border border-[#1B79F5] rounded-xl p-8 md:p-10 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-[#2B7FFF] mb-2">
              Zer<span className="text-blue-300">brg</span>
            </h1>
            <p className="text-xs text-gray-400">
              Please enter your email and password
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                E-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="nama@email.com"
                className="w-full bg-[#060B19] border border-blue-900/70 focus:border-[#2B7FFF] rounded-lg px-4 py-2.5 text-sm text-white outline-none transition-colors"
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
                className="w-full bg-[#060B19] border border-blue-900/70 focus:border-[#2B7FFF] rounded-lg px-4 py-2.5 text-sm text-white outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#2B7FFF] hover:bg-[#1B65D5] text-white font-semibold py-2.5 rounded-lg text-sm transition-colors mt-2 cursor-pointer"
            >
              Login
            </button>
          </form>
        </div>
      </main>

      {/* Footer Minimalis sesuai Wireframe Login */}
      <footer className="relative z-10 w-full px-8 py-6">
        <div className="container mx-auto flex gap-6 text-xs text-gray-400">
          <Link href="#" className="hover:text-white transition-colors">
            Terms of service
          </Link>
          <Link href="#" className="hover:text-white transition-colors">
            Get Help
          </Link>
        </div>
      </footer>
    </div>
  );
}