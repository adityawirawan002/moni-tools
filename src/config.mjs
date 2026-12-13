export const APP_NAME = "MoniTools";
export const APP_VERSION = "1.1.0";
export const DEFAULT_BASE_URL = "https://tools.monis.dpdns.org";
export const USER_AGENT = "MoniTools/1.1 (+https://tools.monis.dpdns.org)";
export const SIDESHIFT_API_BASE = "https://sideshift.ai/api/v2";
export const RELAY_API_BASE = "https://api.relay.link";
export const RELAY_FEE_RECIPIENT = "0x9FEBfE0faE405d8A150E4734bf65B02565B28D3C";
export const RELAY_FEE_BPS = "25";

export const RELAY_ASSETS = [
  { id: "8453:0x0000000000000000000000000000000000000000", chainId: 8453, chainName: "Base", symbol: "ETH", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "ETH (Base)" },
  { id: "8453:0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", chainId: 8453, chainName: "Base", symbol: "USDC", decimals: 6, address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", label: "USDC (Base)" },
  { id: "42161:0x0000000000000000000000000000000000000000", chainId: 42161, chainName: "Arbitrum", symbol: "ETH", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "ETH (Arbitrum)" },
  { id: "42161:0xaf88d065e77c8cC2239327C5EDb3A432268e5831", chainId: 42161, chainName: "Arbitrum", symbol: "USDC", decimals: 6, address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", label: "USDC (Arbitrum)" },
  { id: "42161:0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", chainId: 42161, chainName: "Arbitrum", symbol: "USDT", decimals: 6, address: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", label: "USDT (Arbitrum)" },
  { id: "1:0x0000000000000000000000000000000000000000", chainId: 1, chainName: "Ethereum", symbol: "ETH", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "ETH (Ethereum)" },
  { id: "1:0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", chainId: 1, chainName: "Ethereum", symbol: "USDC", decimals: 6, address: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", label: "USDC (Ethereum)" },
  { id: "1:0xdAC17F958D2ee523a2206206994597C13D831ec7", chainId: 1, chainName: "Ethereum", symbol: "USDT", decimals: 6, address: "0xdAC17F958D2ee523a2206206994597C13D831ec7", label: "USDT (Ethereum)" },
  { id: "10:0x0000000000000000000000000000000000000000", chainId: 10, chainName: "Optimism", symbol: "ETH", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "ETH (Optimism)" },
  { id: "10:0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", chainId: 10, chainName: "Optimism", symbol: "USDC", decimals: 6, address: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", label: "USDC (Optimism)" },
  { id: "137:0x0000000000000000000000000000000000000000", chainId: 137, chainName: "Polygon", symbol: "POL", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "POL (Polygon)" },
  { id: "137:0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", chainId: 137, chainName: "Polygon", symbol: "USDC", decimals: 6, address: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", label: "USDC (Polygon)" },
  { id: "56:0x0000000000000000000000000000000000000000", chainId: 56, chainName: "BSC", symbol: "BNB", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "BNB (BSC)" },
  { id: "56:0x55d398326f99059fF775485246999027B3197955", chainId: 56, chainName: "BSC", symbol: "USDT", decimals: 18, address: "0x55d398326f99059fF775485246999027B3197955", label: "USDT (BSC)" },
  { id: "43114:0x0000000000000000000000000000000000000000", chainId: 43114, chainName: "Avalanche", symbol: "AVAX", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "AVAX (Avalanche)" },
  { id: "43114:0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E", chainId: 43114, chainName: "Avalanche", symbol: "USDC", decimals: 6, address: "0xB97EF9Ef8734C71904D8002F8b6Bc66Dd9c48a6E", label: "USDC (Avalanche)" },
  { id: "59144:0x0000000000000000000000000000000000000000", chainId: 59144, chainName: "Linea", symbol: "ETH", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "ETH (Linea)" },
  { id: "534352:0x0000000000000000000000000000000000000000", chainId: 534352, chainName: "Scroll", symbol: "ETH", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "ETH (Scroll)" },
  { id: "130:0x0000000000000000000000000000000000000000", chainId: 130, chainName: "Unichain", symbol: "ETH", decimals: 18, address: "0x0000000000000000000000000000000000000000", label: "ETH (Unichain)" }
];

export const ECOSYSTEM_LINKS = [
  {
    id: "sharp",
    name: "Sharp",
    url: "https://sharp.monis.dpdns.org",
    badge: "Polymarket Intel",
    summary: "Real-time Polymarket whale & multi-wallet cluster radar with self-serve USDC Pro."
  },
  {
    id: "agentroute",
    name: "AgentRoute",
    url: "https://route.monis.dpdns.org",
    badge: "7-Chain Swap MCP",
    summary: "Programmatic 7-chain EVM + Solana quote & swap routing API + official MCP server."
  }
];

export const TOOLS = [
  {
    id: "llm-cost",
    path: "/llm-cost",
    name: "LLM Token & API Cost Calculator",
    shortName: "LLM Cost",
    category: "AI Engineering",
    tagline: "Compare token, cache, batch, and monthly API spend across GPT, Claude, Gemini, DeepSeek, and Llama.",
    description: "Estimate prompt tokens locally and compare real API costs across OpenAI, Anthropic, Google Gemini, DeepSeek, and Llama with prompt caching, batch discounts, and shareable URLs."
  },
  {
    id: "evm-decoder",
    path: "/evm-decoder",
    name: "EVM Unit, Keccak-256 & Calldata Decoder",
    shortName: "EVM Decoder",
    category: "Multi-Chain EVM",
    tagline: "Exact BigInt Wei/Gwei/ETH math, pure-JS Keccak-256 4-byte selectors, ABI words, and L1/L2 gas estimator.",
    description: "Convert Wei, Gwei, and ETH with BigInt precision, hash function signatures via pure-JS Keccak-256, decode 4-byte calldata selectors, and calculate gas cost across Ethereum, Base, Arbitrum, Optimism, Polygon, and BSC."
  },
  {
    id: "polymarket-calc",
    path: "/polymarket-calc",
    name: "Prediction Market EV, Kelly & Arb Calculator",
    shortName: "Polymarket Calc",
    category: "Prediction Markets",
    tagline: "Implied odds, edge, expected value, fractional Kelly sizing, and multi-outcome Dutch-book arb math.",
    description: "Convert prediction market share prices to implied probability and American/Decimal odds, compute EV and Kelly stake sizing, and detect multi-outcome arbitrage spreads."
  },
  {
    id: "dev-utils",
    path: "/dev-utils",
    name: "Local JWT, JSON, Base64/Hex & Timestamp Lab",
    shortName: "Dev Utils",
    category: "Developer Core",
    tagline: "100% browser-local JWT inspection, JSON formatting/key sorting, UTF-8 Base64/Hex, and Unix epoch math.",
    description: "Privacy-first browser-local developer workbench: decode JWT claims and expiry, format or minify JSON, encode UTF-8 Base64/Hex, and convert Unix timestamps without sending data to any server."
  },
  {
    id: "cron-regex",
    path: "/cron-regex",
    name: "Cron Schedule Explainer & Regex Tester",
    shortName: "Cron & Regex",
    category: "Ops & Automation",
    tagline: "Plain-English 5-field cron breakdown with exact next 10 UTC runs alongside live regex group testing.",
    description: "Validate 5-field cron schedules, preview the exact next 10 UTC trigger timestamps, and test JavaScript regular expressions with capture groups and live replacements."
  },
  {
    id: "swap",
    path: "/swap",
    name: "Non-Custodial Cross-Chain Swap Desk",
    shortName: "Swap Desk",
    category: "197-Coin Bridge",
    tagline: "Live SideShift v2 rates across BTC, ETH, USDT, USDC, TON, LTC, SOL, Base, Arbitrum, and 197 coins.",
    description: "Check live non-custodial cross-chain swap quotes across 197 coins via SideShift v2 with transparent min/max bounds, network fees, and zero-KYC routing."
  }
];

export const SWAP_PAIRS = [
  {
    slug: "btc-to-usdt",
    from: "btc-bitcoin",
    to: "usdt-ethereum",
    fromTicker: "BTC",
    fromNetwork: "Bitcoin",
    toTicker: "USDT",
    toNetwork: "Ethereum (ERC-20)",
    defaultAmount: "0.1",
    summary: "Convert native Bitcoin directly into ERC-20 Tether without centralized exchange custody."
  },
  {
    slug: "eth-to-usdc",
    from: "eth-ethereum",
    to: "usdc-ethereum",
    fromTicker: "ETH",
    fromNetwork: "Ethereum",
    toTicker: "USDC",
    toNetwork: "Ethereum (ERC-20)",
    defaultAmount: "1",
    summary: "Lock in USD Coin value from native Ethereum mainnet ETH with live quote bounds."
  },
  {
    slug: "xmr-to-btc",
    from: "xmr-monero",
    to: "btc-bitcoin",
    fromTicker: "XMR",
    fromNetwork: "Monero",
    toTicker: "BTC",
    toNetwork: "Bitcoin",
    defaultAmount: "5",
    summary: "Live SideShift v2 status and corridor check for Monero to Bitcoin non-custodial swaps."
  },
  {
    slug: "ton-to-usdt",
    from: "usdt-ton",
    to: "usdt-ethereum",
    fromTicker: "USDT",
    fromNetwork: "TON",
    toTicker: "USDT",
    toNetwork: "Ethereum (ERC-20)",
    defaultAmount: "250",
    summary: "Bridge TON-network USDT directly to Ethereum ERC-20 USDT with live SideShift settlement bounds."
  },
  {
    slug: "btc-to-eth",
    from: "btc-bitcoin",
    to: "eth-ethereum",
    fromTicker: "BTC",
    fromNetwork: "Bitcoin",
    toTicker: "ETH",
    toNetwork: "Ethereum",
    defaultAmount: "0.1",
    summary: "Direct L1 Bitcoin to native Ethereum mainnet settlement with no wrapped bridge tokens."
  },
  {
    slug: "ltc-to-usdt",
    from: "ltc-litecoin",
    to: "usdt-ethereum",
    fromTicker: "LTC",
    fromNetwork: "Litecoin",
    toTicker: "USDT",
    toNetwork: "Ethereum (ERC-20)",
    defaultAmount: "10",
    summary: "Low-fee Litecoin deposit converted into ERC-20 USDT in a single non-custodial shift."
  },
  {
    slug: "sol-to-btc",
    from: "sol-solana",
    to: "btc-bitcoin",
    fromTicker: "SOL",
    fromNetwork: "Solana",
    toTicker: "BTC",
    toNetwork: "Bitcoin",
    defaultAmount: "10",
    summary: "Rotate Solana SOL directly into self-custodied Bitcoin L1 without exchange accounts."
  },
  {
    slug: "usdt-to-btc",
    from: "usdt-ethereum",
    to: "btc-bitcoin",
    fromTicker: "USDT",
    fromNetwork: "Ethereum (ERC-20)",
    toTicker: "BTC",
    toNetwork: "Bitcoin",
    defaultAmount: "1000",
    summary: "Deploy ERC-20 USDT directly into native Bitcoin L1 with live rate and limits."
  },
  {
    slug: "eth-to-btc",
    from: "eth-ethereum",
    to: "btc-bitcoin",
    fromTicker: "ETH",
    fromNetwork: "Ethereum",
    toTicker: "BTC",
    toNetwork: "Bitcoin",
    defaultAmount: "1",
    summary: "Swap Ethereum mainnet ETH into native Bitcoin L1 in one non-custodial transaction."
  },
  {
    slug: "usdc-to-eth",
    from: "usdc-ethereum",
    to: "eth-ethereum",
    fromTicker: "USDC",
    fromNetwork: "Ethereum (ERC-20)",
    toTicker: "ETH",
    toNetwork: "Ethereum",
    defaultAmount: "1000",
    summary: "Acquire native ETH gas or spot exposure directly from ERC-20 USDC."
  },
  {
    slug: "btc-to-usdc",
    from: "btc-bitcoin",
    to: "usdc-ethereum",
    fromTicker: "BTC",
    fromNetwork: "Bitcoin",
    toTicker: "USDC",
    toNetwork: "Ethereum (ERC-20)",
    defaultAmount: "0.1",
    summary: "Settle native Bitcoin into Ethereum USDC with transparent live exchange rate."
  },
  {
    slug: "sol-to-usdt",
    from: "sol-solana",
    to: "usdt-ethereum",
    fromTicker: "SOL",
    fromNetwork: "Solana",
    toTicker: "USDT",
    toNetwork: "Ethereum (ERC-20)",
    defaultAmount: "10",
    summary: "Bridge Solana SOL to Ethereum ERC-20 Tether without manual multi-hop bridges."
  },
  {
    slug: "btc-to-usdt-ton",
    from: "btc-bitcoin",
    to: "usdt-ton",
    fromTicker: "BTC",
    fromNetwork: "Bitcoin",
    toTicker: "USDT",
    toNetwork: "TON",
    defaultAmount: "0.05",
    summary: "Fund Telegram/TON ecosystem wallets with USDT directly from native Bitcoin."
  },
  {
    slug: "usdt-trc20-to-btc",
    from: "usdt-tron",
    to: "btc-bitcoin",
    fromTicker: "USDT",
    fromNetwork: "Tron (TRC-20)",
    toTicker: "BTC",
    toNetwork: "Bitcoin",
    defaultAmount: "500",
    summary: "Convert high-liquidity TRC-20 Tether into native Bitcoin L1 with zero account signup."
  },
  {
    slug: "eth-base-to-usdc-base",
    from: "eth-base",
    to: "usdc-base",
    fromTicker: "ETH",
    fromNetwork: "Base",
    toTicker: "USDC",
    toNetwork: "Base",
    defaultAmount: "0.5",
    summary: "Fast Base L2 ETH to Base USDC quote with low-cost settlement."
  },
  {
    slug: "eth-arb-to-usdc-arb",
    from: "eth-arbitrum",
    to: "usdc-arbitrum",
    fromTicker: "ETH",
    fromNetwork: "Arbitrum",
    toTicker: "USDC",
    toNetwork: "Arbitrum",
    defaultAmount: "0.5",
    summary: "Arbitrum One ETH to Arbitrum USDC non-custodial conversion."
  },
  {
    slug: "doge-to-usdt",
    from: "doge-doge",
    to: "usdt-ethereum",
    fromTicker: "DOGE",
    fromNetwork: "Dogecoin",
    toTicker: "USDT",
    toNetwork: "Ethereum (ERC-20)",
    defaultAmount: "2000",
    summary: "Settle native Dogecoin directly into ERC-20 USDT with live min/max quote limits."
  },
  {
    slug: "bnb-to-usdt",
    from: "bnb-bsc",
    to: "usdt-bsc",
    fromTicker: "BNB",
    fromNetwork: "BNB Smart Chain",
    toTicker: "USDT",
    toNetwork: "BNB Smart Chain",
    defaultAmount: "1",
    summary: "Convert BNB Smart Chain gas token to BEP-20 USDT without exchange custody."
  },
  {
    slug: "trx-to-usdt",
    from: "trx-tron",
    to: "usdt-tron",
    fromTicker: "TRX",
    fromNetwork: "Tron",
    toTicker: "USDT",
    toNetwork: "Tron (TRC-20)",
    defaultAmount: "1000",
    summary: "Swap native Tron TRX into TRC-20 USDT with live SideShift liquidity."
  },
  {
    slug: "xrp-to-usdt",
    from: "xrp-ripple",
    to: "usdt-ethereum",
    fromTicker: "XRP",
    fromNetwork: "XRP Ledger",
    toTicker: "USDT",
    toNetwork: "Ethereum (ERC-20)",
    defaultAmount: "500",
    summary: "Cross-chain XRP Ledger to Ethereum ERC-20 USDT settlement."
  },
  {
    slug: "avax-to-usdc",
    from: "avax-avax",
    to: "usdc-avax",
    fromTicker: "AVAX",
    fromNetwork: "Avalanche C-Chain",
    toTicker: "USDC",
    toNetwork: "Avalanche C-Chain",
    defaultAmount: "10",
    summary: "Convert Avalanche C-Chain AVAX directly to native Avalanche USDC."
  },
  {
    slug: "dash-to-btc",
    from: "dash-dash",
    to: "btc-bitcoin",
    fromTicker: "DASH",
    fromNetwork: "Dash",
    toTicker: "BTC",
    toNetwork: "Bitcoin",
    defaultAmount: "5",
    summary: "Fast Dash to Bitcoin L1 non-custodial swap with live rate and deposit bounds."
  }
];

export const SWAP_PAIR_MAP = Object.fromEntries(SWAP_PAIRS.map((p) => [p.slug, p]));

// Reference API list prices (USD per 1M tokens) as of public provider docs.
export const LLM_MODELS = [
  { id: "gpt-4.1", provider: "OpenAI", name: "GPT-4.1", inputPer1M: 2.0, cachedPer1M: 0.5, outputPer1M: 8.0, context: "1M", batchDiscount: 0.5 },
  { id: "gpt-4.1-mini", provider: "OpenAI", name: "GPT-4.1 mini", inputPer1M: 0.4, cachedPer1M: 0.1, outputPer1M: 1.6, context: "1M", batchDiscount: 0.5 },
  { id: "gpt-4o", provider: "OpenAI", name: "GPT-4o", inputPer1M: 2.5, cachedPer1M: 1.25, outputPer1M: 10.0, context: "128K", batchDiscount: 0.5 },
  { id: "o3", provider: "OpenAI", name: "o3", inputPer1M: 2.0, cachedPer1M: 0.5, outputPer1M: 8.0, context: "200K", batchDiscount: 0.5 },
  { id: "o4-mini", provider: "OpenAI", name: "o4-mini", inputPer1M: 1.1, cachedPer1M: 0.275, outputPer1M: 4.4, context: "200K", batchDiscount: 0.5 },
  { id: "claude-opus-4", provider: "Anthropic", name: "Claude Opus 4", inputPer1M: 15.0, cachedPer1M: 1.5, outputPer1M: 75.0, context: "200K", batchDiscount: 0.5 },
  { id: "claude-sonnet-4", provider: "Anthropic", name: "Claude Sonnet 4", inputPer1M: 3.0, cachedPer1M: 0.3, outputPer1M: 15.0, context: "200K", batchDiscount: 0.5 },
  { id: "claude-3-5-haiku", provider: "Anthropic", name: "Claude 3.5 Haiku", inputPer1M: 0.8, cachedPer1M: 0.08, outputPer1M: 4.0, context: "200K", batchDiscount: 0.5 },
  { id: "gemini-2.5-pro", provider: "Google", name: "Gemini 2.5 Pro", inputPer1M: 1.25, cachedPer1M: 0.3125, outputPer1M: 10.0, context: "1M", batchDiscount: 0.5 },
  { id: "gemini-2.5-flash", provider: "Google", name: "Gemini 2.5 Flash", inputPer1M: 0.15, cachedPer1M: 0.0375, outputPer1M: 0.6, context: "1M", batchDiscount: 0.5 },
  { id: "gemini-2.0-flash", provider: "Google", name: "Gemini 2.0 Flash", inputPer1M: 0.1, cachedPer1M: 0.025, outputPer1M: 0.4, context: "1M", batchDiscount: 0.5 },
  { id: "deepseek-v3", provider: "DeepSeek", name: "DeepSeek-V3", inputPer1M: 0.27, cachedPer1M: 0.07, outputPer1M: 1.1, context: "128K", batchDiscount: 0.0 },
  { id: "deepseek-r1", provider: "DeepSeek", name: "DeepSeek-R1", inputPer1M: 0.55, cachedPer1M: 0.14, outputPer1M: 2.19, context: "128K", batchDiscount: 0.0 },
  { id: "llama-4-maverick", provider: "Meta (API)", name: "Llama 4 Maverick", inputPer1M: 0.22, cachedPer1M: 0.22, outputPer1M: 0.88, context: "1M", batchDiscount: 0.0 },
  { id: "llama-3.3-70b", provider: "Meta (API)", name: "Llama 3.3 70B", inputPer1M: 0.59, cachedPer1M: 0.59, outputPer1M: 0.79, context: "128K", batchDiscount: 0.0 }
];

export const EVM_CHAINS = [
  { id: "ethereum", name: "Ethereum", symbol: "ETH", defaultGwei: 12, defaultNativeUsd: 2600 },
  { id: "base", name: "Base", symbol: "ETH", defaultGwei: 0.02, defaultNativeUsd: 2600 },
  { id: "arbitrum", name: "Arbitrum One", symbol: "ETH", defaultGwei: 0.05, defaultNativeUsd: 2600 },
  { id: "optimism", name: "OP Mainnet", symbol: "ETH", defaultGwei: 0.02, defaultNativeUsd: 2600 },
  { id: "polygon", name: "Polygon PoS", symbol: "POL", defaultGwei: 35, defaultNativeUsd: 0.35 },
  { id: "bsc", name: "BNB Smart Chain", symbol: "BNB", defaultGwei: 1.2, defaultNativeUsd: 600 }
];

export const EVM_SELECTORS = {
  "a9059cbb": "transfer(address,uint256)",
  "095ea7b3": "approve(address,uint256)",
  "23b872dd": "transferFrom(address,address,uint256)",
  "70a08231": "balanceOf(address)",
  "dd62ed3e": "allowance(address,address)",
  "18160ddd": "totalSupply()",
  "313ce567": "decimals()",
  "95d89b41": "symbol()",
  "06fdde03": "name()",
  "d0e30db0": "deposit()",
  "2e1a7d4d": "withdraw(uint256)",
  "42842e0e": "safeTransferFrom(address,address,uint256)",
  "b88d4fde": "safeTransferFrom(address,address,uint256,bytes)",
  "a22cb465": "setApprovalForAll(address,bool)",
  "6352211e": "ownerOf(uint256)",
  "f242432a": "safeTransferFrom(address,address,uint256,uint256,bytes)",
  "38ed1739": "swapExactTokensForTokens(uint256,uint256,address[],address,uint256)",
  "7ff36ab5": "swapExactETHForTokens(uint256,address[],address,uint256)",
  "18cbafe5": "swapExactTokensForETH(uint256,uint256,address[],address,uint256)",
  "414bf389": "exactInputSingle((address,address,uint24,address,uint256,uint256,uint256,uint160))",
  "04e45aaf": "exactInputSingle((address,address,uint24,address,uint256,uint256,uint160))",
  "3593564c": "execute(bytes,bytes[],uint256)",
  "ac9650d8": "multicall(bytes[])",
  "5ae401dc": "multicall(uint256,bytes[])",
  "d505accf": "permit(address,address,uint256,uint256,uint8,bytes32,bytes32)",
  "2b67b570": "permit(address,((address,uint160,uint48,uint48),address,uint256),bytes)",
  "6a761202": "execTransaction(address,uint256,bytes,uint8,uint256,uint256,uint256,address,address,bytes)",
  "e8e33700": "addLiquidity(address,address,uint256,uint256,uint256,uint256,address,uint256)",
  "baa2abde": "removeLiquidity(address,address,uint256,uint256,uint256,address,uint256)",
  "8da5cb5b": "owner()",
  "f2fde38b": "transferOwnership(address)",
  "715018a6": "renounceOwnership()",
  "3659cfe6": "upgradeTo(address)",
  "4f1ef286": "upgradeToAndCall(address,bytes)",
  "01ffc9a7": "supportsInterface(bytes4)",
  "c0406226": "claim()"
};
