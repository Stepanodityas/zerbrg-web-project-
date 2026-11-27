"use client";

import { useState } from "react";
import { ServerPlan } from "../data/plans";

interface ServerCheckoutModalProps {
  plan: ServerPlan | null;
  onClose: () => void;
  onConfirmPurchase: (details: {
    planName: string;
    ram: number;
    hostname: string;
    os: string;
    region: string;
    paymentMethod: string;
    totalPrice: number;
  }) => void;
}

export default function ServerCheckoutModal({
  plan,
  onClose,
  onConfirmPurchase,
}: ServerCheckoutModalProps) {
  const [hostname, setHostname] = useState("srv01.zerbrg.id");
  const [os, setOs] = useState("Ubuntu Server 24.04 LTS");
  const [region, setRegion] = useState("Jakarta (ID-JKT)");
  const [paymentMethod, setPaymentMethod] = useState("QRIS");

  if (!plan) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmPurchase({
      planName: plan.name,
      ram: plan.ram.amount,
      hostname,
      os,
      region,
      paymentMethod,
      totalPrice: plan.pricing.monthlyPrice,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="bg-[#0B122E] border border-[#1B79F5] rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl text-white relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-white text-xl font-bold cursor-pointer"
          aria-label="Tutup modal"
        >
          ✕
        </button>

        <div className="mb-6">
          <span className="text-xs uppercase tracking-wider text-blue-400 font-semibold">
            Konfigurasi Cloud Server
          </span>
          <h3 className="text-2xl font-bold mt-1">
            {plan.name} — {plan.ram.amount} {plan.ram.unit} RAM
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            {plan.cpu.cores} {plan.cpu.model} • {plan.storage.amount}{" "}
            {plan.storage.unit} {plan.storage.type} • Full Root Access
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Hostname Server
            </label>
            <input
              type="text"
              required
              value={hostname}
              onChange={(e) => setHostname(e.target.value)}
              placeholder="Contoh: app01.domainanda.com"
              className="w-full bg-[#060B19] border border-blue-900/70 focus:border-[#2B7FFF] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Sistem Operasi (OS)
              </label>
              <select
                value={os}
                onChange={(e) => setOs(e.target.value)}
                className="w-full bg-[#060B19] border border-blue-900/70 focus:border-[#2B7FFF] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none"
              >
                <option value="Ubuntu Server 24.04 LTS">Ubuntu 24.04 LTS</option>
                <option value="Ubuntu Server 22.04 LTS">Ubuntu 22.04 LTS</option>
                <option value="Debian 12 Bookworm">Debian 12</option>
                <option value="AlmaLinux 9">AlmaLinux 9</option>
                <option value="Windows Server 2022">Windows Server 2022</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Lokasi Data Center
              </label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full bg-[#060B19] border border-blue-900/70 focus:border-[#2B7FFF] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none"
              >
                <option value="Jakarta (ID-JKT)">Jakarta, Indonesia</option>
                <option value="Singapore (SG-SIN)">Singapore</option>
                <option value="Tokyo (JP-TYO)">Tokyo, Japan</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1.5">
              Metode Pembayaran
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full bg-[#060B19] border border-blue-900/70 focus:border-[#2B7FFF] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none"
            >
              <option value="QRIS">QRIS (GoPay, OVO, DANA, ShopeePay)</option>
              <option value="Virtual Account BCA">Virtual Account BCA</option>
              <option value="Virtual Account Mandiri">
                Virtual Account Mandiri
              </option>
            </select>
          </div>

          <div className="bg-[#060B19] border border-blue-900/50 rounded-lg p-4 flex justify-between items-center mt-2">
            <span className="text-sm text-gray-400">Total Tagihan (1 Bln)</span>
            <span className="text-xl font-bold text-emerald-400">
              Rp {plan.pricing.monthlyPrice.toLocaleString("id-ID")}
            </span>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-transparent border border-gray-600 hover:border-gray-400 text-gray-300 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 bg-[#2B7FFF] hover:bg-[#1B65D5] text-white py-2.5 rounded-lg text-sm font-bold transition-colors cursor-pointer"
            >
              Deploy Server
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}