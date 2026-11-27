"use client";
import { ServerPlan } from "@/data/plans";

interface PricingCardProps {
  plan: ServerPlan;
  onSelect?: (plan: ServerPlan) => void;
}

export default function PricingCard({ plan, onSelect }: PricingCardProps) {
  return (
    <div className="bg-[#0B122E] border border-blue-800/50 rounded-xl p-6 flex flex-col shadow-lg hover:border-blue-500 transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-3xl font-bold text-white">{plan.name}</h3>
        {plan.isPopular && (
          <span className="bg-emerald-500/20 text-emerald-400 text-xs px-2 py-1 rounded font-semibold">
            TERPOPULER
          </span>
        )}
      </div>

      <div className="text-3xl font-bold text-white mb-6">
        {plan.ram.amount}{" "}
        <span className="text-lg text-gray-400 font-normal">
          {plan.ram.unit} RAM
        </span>
      </div>

      <ul className="text-sm text-gray-400 space-y-2 mb-8 flex-1">
        <li>
          {plan.cpu.cores} Core {plan.cpu.model}
        </li>
        <li>
          {plan.storage.amount} {plan.storage.unit} {plan.storage.type}
        </li>
        <li>Maks {plan.estimatedPlayers} Player</li>
      </ul>

      <div className="mt-auto">
        <div className="text-xl font-bold text-white mb-4">
          Rp {plan.pricing.monthlyPrice.toLocaleString("id-ID")}{" "}
          <span className="text-sm font-normal text-gray-400">/bln</span>
        </div>
        <button
          onClick={() => onSelect && onSelect(plan)}
          className="w-full bg-[#1B428A] hover:bg-[#2B7FFF] text-white py-2.5 rounded-lg font-medium transition-colors cursor-pointer"
        >
          Pilih Paket
        </button>
      </div>
    </div>
  );
}