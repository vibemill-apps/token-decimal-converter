"use client";

import { Chain } from "@/lib/data";

interface ChainSelectProps {
  label: string;
  chains: Chain[];
  value: string;
  onChange: (id: string) => void;
}

export default function ChainSelect({ label, chains, value, onChange }: ChainSelectProps) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-gray-900/70 border border-gray-600 rounded-lg px-3 py-2 text-sm font-mono text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition"
      >
        {chains.map((chain) => (
          <option key={chain.id} value={chain.id}>
            {chain.name}
          </option>
        ))}
      </select>
    </div>
  );
}
