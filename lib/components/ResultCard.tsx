"use client";

import { Token } from "@/lib/data";

interface ResultCardProps {
  convertedAmount: string | null;
  conversionError: string | null;
  sourceChain: string;
  destChain: string;
  token: Token;
  onCopy: () => void;
}

export default function ResultCard({
  convertedAmount,
  conversionError,
  sourceChain,
  destChain,
  token,
  onCopy,
}: ResultCardProps) {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 shadow-xl space-y-4">
      <h2 className="text-xs font-mono uppercase tracking-wider text-gray-400">Conversion Result</h2>
      {conversionError ? (
        <p className="text-red-400 font-mono text-sm">{conversionError}</p>
      ) : convertedAmount ? (
        <>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-mono font-bold text-emerald-400 break-all">
              {convertedAmount}
            </span>
            <button
              onClick={onCopy}
              className="ml-4 px-3 py-1.5 text-xs font-mono uppercase tracking-wider bg-emerald-600 hover:bg-emerald-500 rounded-lg transition"
            >
              Copy
            </button>
          </div>
          <p className="text-xs font-mono text-gray-500">
            {token.symbol} from {sourceChain} → {destChain} (decimal shift: {token.decimals[sourceChain] ?? "?"} → {token.decimals[destChain] ?? "?"})
          </p>
        </>
      ) : (
        <p className="text-gray-500 font-mono text-sm">Enter an amount to see conversion</p>
      )}
    </div>
  );
}
