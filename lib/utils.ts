/**
 * Format a bigint-based amount to a human-readable string with given decimals.
 */
export function formatAmount(value: bigint, decimals: number): string {
  const divisor = 10n ** BigInt(decimals);
  const integer = value / divisor;
  const fraction = value % divisor;
  if (fraction === 0n) return integer.toString();
  const fractionStr = fraction.toString().padStart(decimals, "0");
  return `${integer}.${fractionStr}`;
}

/**
 * Parse a decimal string to a bigint with given decimals.
 */
export function parseAmount(amount: string, decimals: number): bigint {
  const parts = amount.split(".");
  const integer = parts[0] || "0";
  const fraction = (parts[1] || "").padEnd(decimals, "0").slice(0, decimals);
  return BigInt(integer + fraction);
}

/**
 * Generate a random hex color (for fun).
 */
export function randomHexColor(): string {
  return "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0");
}
