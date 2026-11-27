"use client";

import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import PricingCard from "@/components/pricingCard";
import ServerCheckoutModal from "@/components/CheckoutModal";
import { vpsHostingPlans, ServerPlan } from "@/data/plans";

export default function ServerHostingPage() {
  const [selectedPlan, setSelectedPlan] = useState<ServerPlan | null>(null);
  const [purchaseAlert, setPurchaseAlert] = useState<{
    planName: string;
    ram: number;
    hostname: string;
    os: string;
    region: string;
    paymentMethod: string;
    totalPrice: number;
  } | null>(null);

  const handleConfirmPurchase = (details: {
    planName: string;
    ram: number;
    hostname: string;
    os: string;
    region: string;
    paymentMethod: string;
    totalPrice: number;
  }) => {
    setSelectedPlan(null);
    setPurchaseAlert(details);

    setTimeout(() => {
      setPurchaseAlert(null);
    }, 8000);
  };

  return (
    <div className="min-h-screen bg-[#060B19] text-white font-sans relative overflow-hidden">
      {/* Dekorasi garis latar belakang */}
      <div
        className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 20%, #1B79F5 0%, transparent 50%)",
        }}
      />

      {/* Alert Notifikasi Pembelian Berhasil */}
      {purchaseAlert && (
        <div className="fixed top-24 right-4 md:right-8 z-50 max-w-md w-full bg-[#0B122E] border-l-4 border-emerald-500 text-white p-4 rounded-xl shadow-2xl flex items-start justify-between gap-4">
          <div>
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-bold px-2 py-0.5 rounded">
              SERVER DEPLOYED
            </span>
            <p className="text-sm font-semibold mt-1">
              {purchaseAlert.planName} ({purchaseAlert.hostname}) aktif!
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {purchaseAlert.os} • {purchaseAlert.region} • Via{" "}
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

        {/* Banner Hero Server Hosting (Layout sama dengan MC Server Hosting) */}
        <section className="container mx-auto px-4 pt-10 pb-8 flex justify-center">
          <div className="flex flex-col md:flex-row bg-linear-to-r from-[#0B122E] to-[#112255] border border-[#1B79F5] rounded-xl p-8 md:p-12 max-w-5xl w-full items-center justify-between gap-8 shadow-2xl">
            <div className="flex-1">
              <span className="text-xs uppercase tracking-wider text-blue-400 font-semibold">
                Cloud &amp; Dedicated Hosting
              </span>
              <h1 className="text-4xl md:text-5xl font-serif text-white mt-2 mb-3 leading-tight">
                High-Speed <span className="text-[#38BDF8]">Cloud</span>
                <br />
                Server Hosting
              </h1>
              <p className="text-sm text-gray-300 mb-6">
                Full Root Access, NVMe SSD &amp; Anti-DDoS Protection
              </p>

              <div className="mb-6">
                <p className="text-xs text-emerald-400 font-medium">
                  Mulai dari
                </p>
                <p className="text-xl font-bold text-white">Rp 51.000 /bln</p>
              </div>

              <a
                href="#paket-vps"
                className="inline-block bg-[#2B7FFF] hover:bg-[#1B65D5] text-white font-bold py-2.5 px-8 rounded-lg transition-colors"
              >
                Buy
              </a>
            </div>

            {/* Area Ilustrasi Server Rack / Cloud */}
            <div className="flex-1 w-full max-w-sm aspect-square md:aspect-4/3 bg-sky-900/40 border-2 border-blue-500/40 rounded-lg flex items-center justify-center relative overflow-hidden">
              {/* Ganti div ini dengan <Image src="/server-rack.png" ... /> */}
              <span className="text-blue-200 font-semibold text-center px-4">
                Cloud Server Rack Illustration
              </span>
            </div>
          </div>
        </section>

        {/* Section Paket & Konfigurator */}
        <section
          id="paket-vps"
          className="container mx-auto px-4 py-12 max-w-5xl"
        >
          <div className="mb-8">
            <p className="text-sm text-gray-400 mb-1">Paket &amp; konfigurator</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Pilih spek cloud server
            </h2>
          </div>

          {/* Grid 3 Kolom x 2 Baris (6 Card) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {vpsHostingPlans.map((plan) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                onSelect={(chosenPlan) => setSelectedPlan(chosenPlan)}
              />
            ))}
          </div>
        </section>

        <Footer />
      </div>

      {/* Modal Konfigurasi & Pembelian VPS */}
      <ServerCheckoutModal
        plan={selectedPlan}
        onClose={() => setSelectedPlan(null)}
        onConfirmPurchase={handleConfirmPurchase}
      />
    </div>
  );
}