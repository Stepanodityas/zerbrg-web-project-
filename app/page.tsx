
"use client"
import Image from "next/image";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PricingCard from "@/components/pricingCard";
import { serverPlansData } from "@/data/plans";
import CheckoutModal from "@/components/CheckoutModal";
import { mcServerPlans, ServerPlan } from "@/data/plans";
import { useState } from "react";

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<ServerPlan | null>(null);
  const [purchaseAlert, setPurchaseAlert] = useState<{
    serverName: string;
    ram: number;
    software: string;
    version: string;
    paymentMethod: string;
    totalPrice: number;
  } | null>(null);

  const handleConfirmPurchase = (details: {
    planName: string;
    ram: number;
    serverName: string;
    software: string;
    version: string;
    paymentMethod: string;
    totalPrice: number;
  }) => {
    setSelectedPlan(null);
    setPurchaseAlert(details);

    // Menghilangkan alert otomatis setelah 8 detik
    setTimeout(() => {
      setPurchaseAlert(null);
    }, 8000);
  };
  return (
    <main className="min-h-screen bg-[#060B19] text-white font-sans relative overflow-hidden">
      {/* Background decoration to simulate the wavy lines */}
      <div
        className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, #1B79F5 0%, transparent 50%)",
        }}
      ></div>
      {purchaseAlert && (
        <div className="fixed top-24 right-4 md:right-8 z-50 max-w-md w-full bg-[#0B122E] border-l-4 border-emerald-500 text-white p-4 rounded-xl shadow-2xl flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2 py-0.5 rounded">
                PEMBELIAN BERHASIL
              </span>
            </div>
            <p className="text-sm font-semibold">
              Server &quot;{purchaseAlert.serverName}&quot; ({purchaseAlert.ram}{" "}
              GB RAM) siap dibuat!
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {purchaseAlert.software} {purchaseAlert.version} • Dibayar via{" "}
              {purchaseAlert.paymentMethod} (Rp{" "}
              {purchaseAlert.totalPrice.toLocaleString("id-ID")})
            </p>
          </div>
          <button
            onClick={() => setPurchaseAlert(null)}
            className="text-gray-400 hover:text-white text-sm font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      <div className="relative z-10">
        <Header />

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12 flex justify-center">
          <div className="flex flex-col md:flex-row bg-[#0B122E] border border-[#1B79F5] rounded-xl p-8 md:p-12 max-w-5xl w-full gap-8 md:gap-16 shadow-2xl relative overflow-hidden">
            <div className="flex flex-col justify-between flex-1 py-2 z-10">
              <div>
                <h1 className="text-5xl md:text-6xl text-white font-serif leading-tight">
                  Beli server
                  <br />
                  tapi mahal?
                  <br />
                  Di Oja.com
                  <br />
                  aja!
                </h1>
                <p className="text-lg md:text-xl text-gray-300 font-serif italic mt-10 mb-10 max-w-sm leading-snug">
                  Untuk informasi lebih lanjut, tekan tombol dibawah
                </p>
              </div>
              <button className="bg-[#2B7FFF] hover:bg-[#1B65D5] text-white font-bold py-3 px-8 rounded-lg w-fit transition-colors">
                Kunjungi situs
              </button>
            </div>
            <div className="flex-1 relative w-full aspect-4/5 md:aspect-auto md:min-h-100 z-10">
              {/* Replace with your actual sword image path */}
              <div className="absolute inset-0  rounded-lg flex items-center justify-center ">
                <Image
                  src="/sword.png"
                  alt="web"
                  width={400}
                  height={100}
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Transition Text */}
        <section className="text-center py-12 px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mau bikin server buat nge game
            <br />
            bareng tapi mau yang murah?
          </h2>
          <p className="text-gray-400 italic">
            Nih, ada paket yang hemat di kantong
            <br />
            di bawah tuuh!
          </p>
        </section>

        {/* Pricing Cards Section */}
        <section className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {serverPlansData.slice(0, 3).map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </section>

        <section className="container mx-auto px-4 py-16 flex flex-col items-center">
          <h3 className="text-2xl font-bold mb-8 text-center">
            Server hosting
          </h3>
          <div className="w-full max-w-4xl bg-[#0B122E] border border-blue-900 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 shadow-xl">
            <div className="flex-1">
              <h4 className="text-2xl font-bold text-blue-400 mb-2">
                point.com, server hosting dengan harga terjangkau
              </h4>
              <p className="text-gray-400 text-sm">
                Untuk informasi lebih lanjut, kunjungi situs langsung.
              </p>
            </div>
            <div className="flex-1 w-full bg-black aspect-video rounded-lg border border-gray-700 flex items-center justify-center">
              <span className="text-gray-500">Video Player Placeholder</span>
            </div>
          </div>
          {/* Carousel Dots */}
          <div className="flex gap-2 mt-6">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <div className="w-3 h-3 rounded-full bg-blue-900"></div>
            <div className="w-3 h-3 rounded-full bg-blue-900"></div>
            <div className="w-3 h-3 rounded-full bg-blue-900"></div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
}
