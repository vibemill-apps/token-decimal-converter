"use client";

import { Token } from "@/lib/data";

interface TokenSelectProps {
  tokens: Token[];
  value: Token;
  onChange: (token: Token) => void;
}

export default function TokenSelect({ tokens, value, onChange }: TokenSelectProps) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1">
        Token
      </label>
      <select
        value={value.symbol}
        onChange={(e) => {
          const selected = tokens.find((t) => t.symbol === e.target.value);
          if (selected) onChange(selected);
        }}
        className="w-full bg-gray-900/70 border border-gray-600 rounded-lg px-3 py-2 text-sm font-mono text-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition"
      >
        {tokens.map((token) => (
          <option key={token.symbol} value={token.symbol}>
            {token.symbol} – {token.name}
          </option>
        ))}
      </select>
    </div>
  );
}
