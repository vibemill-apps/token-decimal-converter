"use client";

import { useState, useCallback, useEffect } from "react";
import { chains, tokens, chainAddressPrefixes, validateAddress } from "@/lib/data";
import ChainSelect from "@/lib/components/ChainSelect";
import TokenSelect from "@/lib/components/TokenSelect";
import ResultCard from "@/lib/components/ResultCard";

export default function Home() {
  const [sourceChain, setSourceChain] = useState(chains[0].id);
  const [destChain, setDestChain] = useState(chains[1].id);
  const [token, setToken] = useState(tokens[0]);
  const [amount, setAmount] = useState("");
  const [recipient, setRecipient] = useState("");
  const [addressValid, setAddressValid] = useState<boolean | null>(null);
  const [addressError, setAddressError] = useState<string | null>(null);
  const [convertedAmount, setConvertedAmount] = useState<string | null>(null);
  const [conversionError, setConversionError] = useState<string | null>(null);

  // Validate address when recipient or dest chain changes
  useEffect(() => {
    if (recipient && destChain) {
      const chain = chains.find((c) => c.id === destChain);
      if (chain) {
        const { valid, error } = validateAddress(recipient, chain);
        setAddressValid(valid);
        setAddressError(error ?? null);
      }
    } else {
      setAddressValid(null);
      setAddressError(null);
    }
  }, [recipient, destChain]);

  // Compute conversion whenever inputs change
  useEffect(() => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setConvertedAmount(null);
      setConversionError(null);
      return;
    }
    const srcChain = chains.find((c) => c.id === sourceChain);
    const dstChain = chains.find((c) => c.id === destChain);
    if (!srcChain || !dstChain) return;

    const srcDecimals = token.decimals[srcChain.id];
    const dstDecimals = token.decimals[dstChain.id];
    if (srcDecimals === undefined || dstDecimals === undefined) {
      setConversionError(`Token ${token.symbol} not supported on one of the selected chains.`);
      setConvertedAmount(null);
      return;
    }

    const raw = BigInt(Math.round(Number(amount) * 10 ** srcDecimals));
    const factor = 10n ** BigInt(srcDecimals - dstDecimals);
    let converted: bigint;
    if (srcDecimals >= dstDecimals) {
      converted = raw / factor;
    } else {
      converted = raw * factor;
    }
    const formatted = (Number(converted) / 10 ** dstDecimals).toFixed(dstDecimals);
    setConvertedAmount(formatted);
    setConversionError(null);
  }, [amount, sourceChain, destChain, token]);

  const handleCopy = useCallback(async () => {
    if (convertedAmount) {
      await navigator.clipboard.writeText(convertedAmount);
    }
  }, [convertedAmount]);

  const handleReset = useCallback(() => {
    setAmount("");
    setRecipient("");
    setAddressValid(null);
    setAddressError(null);
    setConvertedAmount(null);
    setConversionError(null);
  }, []);

  const handleExample = useCallback(() => {
    setAmount("100.50");
    setRecipient("0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18");
    setSourceChain(chains[0].id);
    setDestChain(chains[1].id);
    setToken(tokens[0]);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-gray-200 p-4 md:p-8">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 text-3xl font-mono font-bold text-emerald-400">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            DecimalBridge
          </div>
          <p className="text-sm text-gray-400 max-w-md mx-auto">
            Convert token amounts across different decimal standards and validate addresses before bridging.
          </p>
        </header>

        {/* Input Surface */}
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 space-y-5 border border-gray-700/50 shadow-xl">
          {/* Token & Amount row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TokenSelect tokens={tokens} value={token} onChange={setToken} />
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1">
                Amount
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 100.50"
                className="w-full bg-gray-900/70 border border-gray-600 rounded-lg px-3 py-2 text-lg font-mono text-emerald-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition"
              />
            </div>
          </div>

          {/* Source & Destination chains */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ChainSelect
              label="Source Chain"
              chains={chains}
              value={sourceChain}
              onChange={setSourceChain}
            />
            <ChainSelect
              label="Destination Chain"
              chains={chains}
              value={destChain}
              onChange={setDestChain}
            />
          </div>

          {/* Recipient address */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-1">
              Recipient Address (optional pre-flight check)
            </label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="0x... or bc1..."
              className="w-full bg-gray-900/70 border border-gray-600 rounded-lg px-3 py-2 font-mono text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition"
            />
            {addressValid !== null && (
              <p
                className={`mt-1 text-xs font-mono ${
                  addressValid ? "text-green-400" : "text-red-400"
                }`}
              >
                {addressValid ? "✓ Address appears valid" : `✗ ${addressError || "Invalid address"}`}
              </p>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={handleExample}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-gray-700 hover:bg-gray-600 rounded-lg transition"
            >
              Load Example
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 text-xs font-mono uppercase tracking-wider bg-gray-700 hover:bg-gray-600 rounded-lg transition"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Output */}
        <ResultCard
          convertedAmount={convertedAmount}
          conversionError={conversionError}
          sourceChain={sourceChain}
          destChain={destChain}
          token={token}
          onCopy={handleCopy}
        />

        {/* Recent conversions (localStorage) */}
        <RecentConversions />
      </div>
    </main>
  );
}

function RecentConversions() {
  const [recent, setRecent] = useState<{ from: string; to: string; amount: string; result: string }[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("decimalBridge_recent");
    if (stored) {
      try {
        setRecent(JSON.parse(stored));
      } catch {}
    }
  }, []);

  // This component doesn't auto-update; it's read-only for now
  if (recent.length === 0) return null;

  return (
    <div className="bg-gray-800/30 rounded-2xl p-4 border border-gray-700/30">
      <h3 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3">Recent Conversions</h3>
      <div className="space-y-2">
        {recent.map((item, i) => (
          <div key={i} className="flex justify-between text-sm font-mono text-gray-300">
            <span>{item.amount} {item.from}</span>
            <span className="text-emerald-400">{item.result} {item.to}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
