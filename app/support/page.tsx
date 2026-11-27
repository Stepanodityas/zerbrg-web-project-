"use client";

import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function SupportPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submittedAlert, setSubmittedAlert] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedAlert(true);

    // Reset form setelah dikirim
    setFullName("");
    setEmail("");
    setSubject("");
    setMessage("");

    setTimeout(() => {
      setSubmittedAlert(false);
    }, 6000);
  };

  return (
    <div className="min-h-screen bg-[#060B19] text-white font-sans relative overflow-hidden">
      {/* Dekorasi garis biru bergelombang di latar belakang */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 75% 45%, #1B79F5 0%, transparent 55%)",
        }}
      />

      {/* Alert Notifikasi Pesan Terkirim */}
      {submittedAlert && (
        <div className="fixed top-24 right-4 md:right-8 z-50 max-w-md w-full bg-[#0B122E] border-l-4 border-[#2B7FFF] text-white p-4 rounded-xl shadow-2xl flex items-start justify-between gap-4">
          <div>
            <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-2 py-0.5 rounded">
              PESAN TERKIRIM
            </span>
            <p className="text-sm font-semibold mt-1.5">
              Terima kasih telah menghubungi Tim Zerberg!
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Tim teknis kami akan segera meninjau dan membalas pesan Anda melalui email.
            </p>
          </div>
          <button
            onClick={() => setSubmittedAlert(false)}
            className="text-gray-400 hover:text-white text-sm font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      <div className="relative z-10">
        <Header />

        {/* Hero Banner Support */}
        <section className="w-full bg-[#0B1543]/90 border-b border-blue-900/50 py-16 md:py-24 px-6">
          <div className="container mx-auto max-w-5xl">
            <p className="font-inria-serif text-lg md:text-xl mb-2">
              <span className="text-gray-200">Kontak &amp; </span>
              <span className="text-[#2B7FFF] font-semibold">Bantuan</span>
            </p>

            <h1 className="font-inria-serif font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-4">
              Hubungi Tim Zerberg
            </h1>

            <p className="font-inria-serif text-base md:text-lg text-gray-300 max-w-xl leading-relaxed">
              Pilih departmen agar pesan atau kendala anda ditangani
              <br className="hidden sm:inline" /> secara cepat oleh teknis yang tepat
            </p>
          </div>
        </section>

        {/* Section Formulir Kontak */}
        <section className="container mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-2xl md:text-3xl font-bold tracking-wide uppercase text-white mb-6">
            FORMULIR KONTAK
          </h2>

          <div className="bg-[#08102B]/90 border border-[#1B79F5] rounded-xl p-6 sm:p-10 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Baris 1: Nama Lengkap & Alamat E-mail */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block font-inria-serif text-base md:text-lg text-gray-200 mb-2"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Masukkan nama lengkap Anda"
                    className="w-full bg-[#0B1742] border border-[#1B79F5]/80 focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block font-inria-serif text-base md:text-lg text-gray-200 mb-2"
                  >
                    Alamat E-mail
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full bg-[#0B1742] border border-[#1B79F5]/80 focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Baris 2: Subjek pesan */}
              <div>
                <label
                  htmlFor="subject"
                  className="block font-inria-serif text-base md:text-lg text-gray-200 mb-2"
                >
                  Subjek pesan
                </label>
                <input
                  id="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Contoh: Kendala konfigurasi server Minecraft Forge 1.20.1"
                  className="w-full bg-[#0B1742] border border-[#1B79F5]/80 focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] rounded-lg px-4 py-3.5 text-sm text-white placeholder-gray-500 outline-none transition-colors"
                />
              </div>

              {/* Baris 3: Detail pesan */}
              <div>
                <label
                  htmlFor="message"
                  className="block font-inria-serif text-base md:text-lg text-gray-200 mb-2"
                >
                  Detail pesan
                </label>
                <textarea
                  id="message"
                  rows={6}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Jelaskan kendala atau pertanyaan Anda secara rinci..."
                  className="w-full bg-[#0B1742] border border-[#1B79F5]/80 focus:border-[#2B7FFF] focus:ring-1 focus:ring-[#2B7FFF] rounded-lg px-4 py-3.5 text-sm text-white placeholder-gray-500 outline-none transition-colors resize-y"
                />
              </div>

              {/* Tombol Kirim */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="bg-[#2B7FFF] hover:bg-[#1B65D5] text-white font-semibold py-3 px-10 rounded-lg text-sm transition-colors cursor-pointer shadow-lg"
                >
                  Kirim Pesan
                </button>
              </div>
            </form>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}