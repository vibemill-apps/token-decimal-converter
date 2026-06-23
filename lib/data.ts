export interface Chain {
  id: string;
  name: string;
  prefix: string; // address prefix like "0x" for EVM
  regex: RegExp;   // address validation regex
}

export interface Token {
  symbol: string;
  name: string;
  decimals: Record<string, number>; // chainId -> decimals
}

export const chains: Chain[] = [
  { id: "ethereum", name: "Ethereum", prefix: "0x", regex: /^0x[a-fA-F0-9]{40}$/ },
  { id: "polygon", name: "Polygon", prefix: "0x", regex: /^0x[a-fA-F0-9]{40}$/ },
  { id: "arbitrum", name: "Arbitrum", prefix: "0x", regex: /^0x[a-fA-F0-9]{40}$/ },
  { id: "optimism", name: "Optimism", prefix: "0x", regex: /^0x[a-fA-F0-9]{40}$/ },
  { id: "bsc", name: "BSC", prefix: "0x", regex: /^0x[a-fA-F0-9]{40}$/ },
  { id: "solana", name: "Solana", prefix: "", regex: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/ },
];

export const tokens: Token[] = [
  {
    symbol: "USDC",
    name: "USD Coin",
    decimals: {
      ethereum: 6,
      polygon: 6,
      arbitrum: 6,
      optimism: 6,
      bsc: 18,
      solana: 6,
    },
  },
  {
    symbol: "USDT",
    name: "Tether",
    decimals: {
      ethereum: 6,
      polygon: 6,
      arbitrum: 6,
      optimism: 6,
      bsc: 18,
      solana: 6,
    },
  },
  {
    symbol: "WETH",
    name: "Wrapped Ether",
    decimals: {
      ethereum: 18,
      polygon: 18,
      arbitrum: 18,
      optimism: 18,
      bsc: 18,
    },
  },
  {
    symbol: "WBTC",
    name: "Wrapped Bitcoin",
    decimals: {
      ethereum: 8,
      polygon: 8,
      arbitrum: 8,
      optimism: 8,
      bsc: 8,
    },
  },
];

export const chainAddressPrefixes: Record<string, string> = {
  ethereum: "0x",
  polygon: "0x",
  arbitrum: "0x",
  optimism: "0x",
  bsc: "0x",
  solana: "",
};

export function validateAddress(
  address: string,
  chain: Chain
): { valid: boolean; error?: string } {
  if (!address) return { valid: false, error: "Address is empty" };
  if (chain.prefix && !address.startsWith(chain.prefix)) {
    return { valid: false, error: `Address must start with "${chain.prefix}"` };
  }
  if (!chain.regex.test(address)) {
    return { valid: false, error: `Invalid format for ${chain.name}` };
  }
  return { valid: true };
}
// trying
// adjust
