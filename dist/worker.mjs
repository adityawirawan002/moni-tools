// MoniTools — single-file zero-dependency Cloudflare Worker bundle.

// Generated deterministically by scripts/build.mjs.

const APP_NAME = "MoniTools";
const APP_VERSION = "1.1.0";
const DEFAULT_BASE_URL = "https://tools.monis.dpdns.org";
const USER_AGENT = "MoniTools/1.1 (+https://tools.monis.dpdns.org)";
const SIDESHIFT_API_BASE = "https://sideshift.ai/api/v2";
const RELAY_API_BASE = "https://api.relay.link";
const RELAY_FEE_RECIPIENT = "0x9FEBfE0faE405d8A150E4734bf65B02565B28D3C";
const RELAY_FEE_BPS = "25";

const RELAY_ASSETS = [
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

const ECOSYSTEM_LINKS = [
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

const TOOLS = [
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

const SWAP_PAIRS = [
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

const SWAP_PAIR_MAP = Object.fromEntries(SWAP_PAIRS.map((p) => [p.slug, p]));

// Reference API list prices (USD per 1M tokens) as of public provider docs.
const LLM_MODELS = [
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

const EVM_CHAINS = [
  { id: "ethereum", name: "Ethereum", symbol: "ETH", defaultGwei: 12, defaultNativeUsd: 2600 },
  { id: "base", name: "Base", symbol: "ETH", defaultGwei: 0.02, defaultNativeUsd: 2600 },
  { id: "arbitrum", name: "Arbitrum One", symbol: "ETH", defaultGwei: 0.05, defaultNativeUsd: 2600 },
  { id: "optimism", name: "OP Mainnet", symbol: "ETH", defaultGwei: 0.02, defaultNativeUsd: 2600 },
  { id: "polygon", name: "Polygon PoS", symbol: "POL", defaultGwei: 35, defaultNativeUsd: 0.35 },
  { id: "bsc", name: "BNB Smart Chain", symbol: "BNB", defaultGwei: 1.2, defaultNativeUsd: 600 }
];

const EVM_SELECTORS = {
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

const PAIR_SEGMENT_RE = /^[a-z0-9]{1,20}-[a-z0-9]{2,24}$/i;
const COIN_TOKEN_RE = /^[a-z0-9]{1,20}$/i;
const NETWORK_TOKEN_RE = /^[a-z0-9]{2,24}$/i;
const HEX_64_RE = /^[0-9a-f]{64}$/i;
const ED25519_PKCS8_PREFIX_HEX = "302e020100300506032b657004220420";

const pairCache = new Map();
let coinsCache = { data: null, expiresAt: 0 };

function isValidPairSegment(seg) {
  return typeof seg === "string" && PAIR_SEGMENT_RE.test(seg.trim());
}

function hexToBytes(hex) {
  const clean = String(hex || "").trim().replace(/^0x/i, "");
  if (!clean || clean.length % 2 !== 0 || !/^[0-9a-f]+$/i.test(clean)) {
    throw new Error("Invalid hex string");
  }
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function bytesToHex(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let out = "";
  for (let i = 0; i < arr.length; i++) {
    out += arr[i].toString(16).padStart(2, "0");
  }
  return out;
}

function concatBytes(a, b) {
  const out = new Uint8Array(a.length + b.length);
  out.set(a, 0);
  out.set(b, a.length);
  return out;
}

async function importEd25519PrivateKey(secretKeyHex) {
  const clean = String(secretKeyHex || "").trim();
  if (!HEX_64_RE.test(clean)) {
    throw new Error("SIDESHIFT_SECRET_KEY must be a 64-character hex Ed25519 32-byte seed.");
  }
  const pkcs8 = concatBytes(hexToBytes(ED25519_PKCS8_PREFIX_HEX), hexToBytes(clean));
  return globalThis.crypto.subtle.importKey(
    "pkcs8",
    pkcs8,
    { name: "Ed25519" },
    false,
    ["sign"]
  );
}

async function signSideShiftRequest({
  method,
  path,
  body = "",
  timestampMs = String(Date.now()),
  pubkeyHex,
  secretKeyHex
}) {
  const pub = String(pubkeyHex || "").trim().toLowerCase();
  const sec = String(secretKeyHex || "").trim().toLowerCase();
  if (!HEX_64_RE.test(pub)) {
    throw new Error("SIDESHIFT_PUBKEY must be a 64-character hex public key.");
  }
  const ts = String(timestampMs);
  const upperMethod = String(method || "GET").toUpperCase();
  const bodyString = typeof body === "string" ? body : JSON.stringify(body);
  const canonicalMessage = `${ts}${upperMethod}${path}${bodyString}`;
  const privateKey = await importEd25519PrivateKey(sec);
  const payloadBytes = new TextEncoder().encode(canonicalMessage);
  const signatureBuffer = await globalThis.crypto.subtle.sign("Ed25519", privateKey, payloadBytes);
  const signatureHex = bytesToHex(new Uint8Array(signatureBuffer));
  return {
    timestampMs: ts,
    pubkeyHex: pub,
    signatureHex,
    canonicalMessage,
    headers: {
      "x-sideshift-key": pub,
      "x-sideshift-timestamp": ts,
      "x-sideshift-signature": signatureHex
    }
  };
}

function getAffiliateStatus(env = {}) {
  const affiliateId = String(env?.SIDESHIFT_AFFILIATE_ID || "").trim();
  const pubkey = String(env?.SIDESHIFT_PUBKEY || "").trim();
  const secretKey = String(env?.SIDESHIFT_SECRET_KEY || "").trim();
  const legacySecret = String(env?.SIDESHIFT_SECRET || "").trim();

  const hasEd25519 = HEX_64_RE.test(pubkey) && HEX_64_RE.test(secretKey);
  const hasLegacy = Boolean(legacySecret);
  const authMode = hasEd25519 ? "ed25519" : hasLegacy ? "legacy" : "none";
  const configured = Boolean(affiliateId || hasEd25519 || hasLegacy);

  return {
    configured,
    authMode,
    relayFallbackEnabled: true
  };
}

async function buildSideShiftAuthHeaders(baseHeaders, method, fullUrl, bodyString, env = {}) {
  const headers = { ...baseHeaders };
  const pubkey = String(env?.SIDESHIFT_PUBKEY || "").trim();
  const secretKey = String(env?.SIDESHIFT_SECRET_KEY || "").trim();
  const legacySecret = String(env?.SIDESHIFT_SECRET || "").trim();

  if (HEX_64_RE.test(pubkey) && HEX_64_RE.test(secretKey)) {
    const parsed = new URL(fullUrl);
    const path = `${parsed.pathname}${parsed.search}`;
    const signed = await signSideShiftRequest({
      method,
      path,
      body: bodyString,
      timestampMs: env?.__timestampMs ? String(env.__timestampMs) : String(Date.now()),
      pubkeyHex: pubkey,
      secretKeyHex: secretKey
    });
    headers["x-sideshift-key"] = signed.pubkeyHex;
    headers["x-sideshift-timestamp"] = signed.timestampMs;
    headers["x-sideshift-signature"] = signed.signatureHex;
  } else if (legacySecret) {
    headers["x-sideshift-secret"] = legacySecret;
  }
  return headers;
}

function prunePairCache() {
  if (pairCache.size <= 200) return;
  const firstKey = pairCache.keys().next().value;
  if (firstKey !== undefined) pairCache.delete(firstKey);
}

async function fetchSideShiftPair(fromRaw, toRaw, env = {}, fetchImpl = globalThis.fetch) {
  const from = String(fromRaw || "").trim().toLowerCase();
  const to = String(toRaw || "").trim().toLowerCase();
  if (!isValidPairSegment(from) || !isValidPairSegment(to)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_PAIR",
      message: "Both 'from' and 'to' must use coin-network format (e.g. btc-bitcoin, usdt-ethereum)."
    };
  }
  if (from === to) {
    return {
      ok: false,
      status: 400,
      code: "IDENTICAL_PAIR",
      message: "Deposit and settle coin-network cannot be identical."
    };
  }

  const ttlMs = Math.max(5, Number(env?.PAIR_CACHE_TTL_SECONDS || 30)) * 1000;
  const cacheKey = `${from}::${to}`;
  const now = Date.now();
  const hit = pairCache.get(cacheKey);
  if (hit && hit.expiresAt > now) {
    return { ...hit.value, cached: true };
  }

  const url = `${SIDESHIFT_API_BASE}/pair/${encodeURIComponent(from)}/${encodeURIComponent(to)}`;
  try {
    const res = await fetchImpl(url, {
      method: "GET",
      headers: {
        "User-Agent": USER_AGENT,
        "Accept": "application/json"
      }
    });
    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }

    if (!res.ok) {
      const errCode = json?.error?.code || "UPSTREAM_ERROR";
      const errMsg = json?.error?.message || `SideShift returned HTTP ${res.status}`;
      const result = {
        ok: false,
        status: res.status === 400 || res.status === 404 ? 422 : 502,
        upstreamStatus: res.status,
        code: errCode,
        message: errMsg,
        from,
        to,
        fetchedAt: new Date(now).toISOString(),
        cached: false
      };
      if (res.status === 400 || res.status === 404) {
        pairCache.set(cacheKey, { value: result, expiresAt: now + Math.min(ttlMs, 15000) });
        prunePairCache();
      }
      return result;
    }

    if (!json || typeof json.rate === "undefined") {
      return {
        ok: false,
        status: 502,
        code: "MALFORMED_UPSTREAM",
        message: "SideShift pair response did not contain a valid rate."
      };
    }

    const result = {
      ok: true,
      status: 200,
      cached: false,
      fetchedAt: new Date(now).toISOString(),
      ttlSeconds: Math.round(ttlMs / 1000),
      from,
      to,
      affiliateConfigured: Boolean(env?.SIDESHIFT_AFFILIATE_ID),
      quote: {
        depositCoin: json.depositCoin,
        depositNetwork: json.depositNetwork,
        settleCoin: json.settleCoin,
        settleNetwork: json.settleNetwork,
        rate: json.rate,
        min: json.min,
        max: json.max
      }
    };
    pairCache.set(cacheKey, { value: result, expiresAt: now + ttlMs });
    prunePairCache();
    return result;
  } catch (err) {
    return {
      ok: false,
      status: 502,
      code: "UPSTREAM_UNREACHABLE",
      message: err?.message || "Failed to reach SideShift v2 API."
    };
  }
}

async function fetchSideShiftCoins(env = {}, fetchImpl = globalThis.fetch) {
  const ttlMs = Math.max(30, Number(env?.COINS_CACHE_TTL_SECONDS || 300)) * 1000;
  const now = Date.now();
  if (coinsCache.data && coinsCache.expiresAt > now) {
    return { ...coinsCache.data, cached: true };
  }

  try {
    const res = await fetchImpl(`${SIDESHIFT_API_BASE}/coins`, {
      method: "GET",
      headers: {
        "User-Agent": USER_AGENT,
        "Accept": "application/json"
      }
    });
    if (!res.ok) {
      return {
        ok: false,
        status: 502,
        code: "UPSTREAM_ERROR",
        message: `SideShift /coins returned HTTP ${res.status}`
      };
    }
    const raw = await res.json();
    if (!Array.isArray(raw)) {
      return {
        ok: false,
        status: 502,
        code: "MALFORMED_UPSTREAM",
        message: "SideShift /coins did not return an array."
      };
    }
    const coins = raw.map((c) => ({
      coin: c.coin,
      name: c.name,
      networks: Array.isArray(c.networks) ? c.networks : [],
      mainnet: c.mainnet || null,
      fixedOnly: Boolean(c.fixedOnly),
      variableOnly: Boolean(c.variableOnly)
    }));
    const payload = {
      ok: true,
      status: 200,
      cached: false,
      fetchedAt: new Date(now).toISOString(),
      totalCoins: coins.length,
      coins
    };
    coinsCache = { data: payload, expiresAt: now + ttlMs };
    return payload;
  } catch (err) {
    return {
      ok: false,
      status: 502,
      code: "UPSTREAM_UNREACHABLE",
      message: err?.message || "Failed to reach SideShift /coins."
    };
  }
}

async function createSideShiftOrder(body, request, env = {}, fetchImpl = globalThis.fetch) {
  const affiliateId = String(env?.SIDESHIFT_AFFILIATE_ID || "").trim();
  if (!affiliateId) {
    return {
      ok: false,
      status: 503,
      code: "AFFILIATE_NOT_CONFIGURED",
      message: "Non-custodial shift creation requires SIDESHIFT_AFFILIATE_ID to be configured on this Worker. Live read-only quotes remain available via GET /api/pair."
    };
  }

  const depositCoin = String(body?.depositCoin || "").trim();
  const depositNetwork = String(body?.depositNetwork || "").trim().toLowerCase();
  const settleCoin = String(body?.settleCoin || "").trim();
  const settleNetwork = String(body?.settleNetwork || "").trim().toLowerCase();
  const settleAddress = String(body?.settleAddress || "").trim();
  const refundAddress = String(body?.refundAddress || "").trim();
  const settleMemo = String(body?.settleMemo || "").trim();
  const refundMemo = String(body?.refundMemo || "").trim();
  const shiftType = body?.type === "fixed" ? "fixed" : "variable";
  const depositAmount = body?.depositAmount !== undefined && body?.depositAmount !== "" ? String(body.depositAmount).trim() : "";

  if (!COIN_TOKEN_RE.test(depositCoin) || !NETWORK_TOKEN_RE.test(depositNetwork) ||
      !COIN_TOKEN_RE.test(settleCoin) || !NETWORK_TOKEN_RE.test(settleNetwork)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_ASSETS",
      message: "Valid depositCoin, depositNetwork, settleCoin, and settleNetwork are required."
    };
  }
  if (settleAddress.length < 8 || settleAddress.length > 160) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_SETTLE_ADDRESS",
      message: "Provide a valid destination settleAddress."
    };
  }

  const cfIp = request?.headers?.get("cf-connecting-ip");
  const xff = request?.headers?.get("x-forwarded-for");
  const userIp = (cfIp || (xff ? xff.split(",")[0].trim() : "") || "127.0.0.1");

  const baseHeaders = {
    "User-Agent": USER_AGENT,
    "Content-Type": "application/json",
    "Accept": "application/json",
    "x-user-ip": userIp
  };

  try {
    if (shiftType === "fixed") {
      if (!depositAmount || !(Number(depositAmount) > 0)) {
        return {
          ok: false,
          status: 400,
          code: "AMOUNT_REQUIRED",
          message: "Fixed-rate shifts require a positive depositAmount."
        };
      }
      const quoteUrl = `${SIDESHIFT_API_BASE}/quotes`;
      const quoteBody = JSON.stringify({
        depositCoin,
        depositNetwork,
        settleCoin,
        settleNetwork,
        depositAmount,
        affiliateId
      });
      const quoteHeaders = await buildSideShiftAuthHeaders(baseHeaders, "POST", quoteUrl, quoteBody, env);
      const qRes = await fetchImpl(quoteUrl, {
        method: "POST",
        headers: quoteHeaders,
        body: quoteBody
      });
      const qJson = await qRes.json().catch(() => null);
      if (!qRes.ok || !qJson?.id) {
        return {
          ok: false,
          status: qRes.status >= 400 && qRes.status < 500 ? 422 : 502,
          code: qJson?.error?.code || "QUOTE_FAILED",
          message: qJson?.error?.message || `SideShift /quotes returned HTTP ${qRes.status}`
        };
      }
      const payload = {
        quoteId: qJson.id,
        settleAddress,
        affiliateId
      };
      if (refundAddress) payload.refundAddress = refundAddress;
      if (settleMemo) payload.settleMemo = settleMemo;
      if (refundMemo) payload.refundMemo = refundMemo;

      const fixedUrl = `${SIDESHIFT_API_BASE}/shifts/fixed`;
      const fixedBody = JSON.stringify(payload);
      const fixedHeaders = await buildSideShiftAuthHeaders(baseHeaders, "POST", fixedUrl, fixedBody, env);
      const sRes = await fetchImpl(fixedUrl, {
        method: "POST",
        headers: fixedHeaders,
        body: fixedBody
      });
      const sJson = await sRes.json().catch(() => null);
      if (!sRes.ok) {
        return {
          ok: false,
          status: sRes.status >= 400 && sRes.status < 500 ? 422 : 502,
          code: sJson?.error?.code || "SHIFT_FAILED",
          message: sJson?.error?.message || `SideShift /shifts/fixed returned HTTP ${sRes.status}`
        };
      }
      return { ok: true, status: 201, type: "fixed", shift: sJson };
    }

    const payload = {
      depositCoin,
      depositNetwork,
      settleCoin,
      settleNetwork,
      settleAddress,
      affiliateId
    };
    if (refundAddress) payload.refundAddress = refundAddress;
    if (settleMemo) payload.settleMemo = settleMemo;
    if (refundMemo) payload.refundMemo = refundMemo;

    const varUrl = `${SIDESHIFT_API_BASE}/shifts/variable`;
    const varBody = JSON.stringify(payload);
    const varHeaders = await buildSideShiftAuthHeaders(baseHeaders, "POST", varUrl, varBody, env);
    const sRes = await fetchImpl(varUrl, {
      method: "POST",
      headers: varHeaders,
      body: varBody
    });
    const sJson = await sRes.json().catch(() => null);
    if (!sRes.ok) {
      return {
        ok: false,
        status: sRes.status >= 400 && sRes.status < 500 ? 422 : 502,
        code: sJson?.error?.code || "SHIFT_FAILED",
        message: sJson?.error?.message || `SideShift /shifts/variable returned HTTP ${sRes.status}`
      };
    }
    return { ok: true, status: 201, type: "variable", shift: sJson };
  } catch (err) {
    return {
      ok: false,
      status: 502,
      code: "UPSTREAM_UNREACHABLE",
      message: err?.message || "Failed to contact SideShift v2 shift endpoint."
    };
  }
}

function clearSideShiftCaches() {
  pairCache.clear();
  coinsCache = { data: null, expiresAt: 0 };
}

const EVM_ADDRESS_RE = /^0x[0-9a-f]{40}$/i;
const UINT_STRING_RE = /^[1-9][0-9]{0,77}$/;
const TRADE_TYPES = new Set(["EXACT_INPUT", "EXACT_OUTPUT", "EXPECTED_OUTPUT"]);

function parseRelayQuoteParams(input = {}) {
  const originChainId = Number(input.originChainId);
  const destinationChainId = Number(input.destinationChainId);
  const originCurrency = String(input.originCurrency || "").trim();
  const destinationCurrency = String(input.destinationCurrency || "").trim();
  const amount = String(input.amount || "").trim();
  const userRaw = String(input.user || "").trim();
  const recipientRaw = String(input.recipient || "").trim();
  const tradeTypeRaw = String(input.tradeType || "EXACT_INPUT").trim().toUpperCase();

  if (!Number.isInteger(originChainId) || originChainId <= 0 || originChainId > 100_000_000) {
    return { ok: false, status: 400, code: "INVALID_ORIGIN_CHAIN", message: "originChainId must be a valid positive integer chain ID." };
  }
  if (!Number.isInteger(destinationChainId) || destinationChainId <= 0 || destinationChainId > 100_000_000) {
    return { ok: false, status: 400, code: "INVALID_DESTINATION_CHAIN", message: "destinationChainId must be a valid positive integer chain ID." };
  }
  if (!EVM_ADDRESS_RE.test(originCurrency)) {
    return { ok: false, status: 400, code: "INVALID_ORIGIN_CURRENCY", message: "originCurrency must be a valid 0x EVM token address (0x000...000 for native gas token)." };
  }
  if (!EVM_ADDRESS_RE.test(destinationCurrency)) {
    return { ok: false, status: 400, code: "INVALID_DESTINATION_CURRENCY", message: "destinationCurrency must be a valid 0x EVM token address (0x000...000 for native gas token)." };
  }
  if (originChainId === destinationChainId && originCurrency.toLowerCase() === destinationCurrency.toLowerCase()) {
    return { ok: false, status: 400, code: "IDENTICAL_ASSET", message: "Origin and destination chain/currency cannot be identical." };
  }
  if (!UINT_STRING_RE.test(amount)) {
    return { ok: false, status: 400, code: "INVALID_AMOUNT", message: "amount must be a positive base-unit integer string (e.g. 100000000000000000 for 0.1 ETH)." };
  }
  if (userRaw && !EVM_ADDRESS_RE.test(userRaw)) {
    return { ok: false, status: 400, code: "INVALID_USER_ADDRESS", message: "user must be a valid 0x EVM wallet address when provided." };
  }
  if (recipientRaw && !EVM_ADDRESS_RE.test(recipientRaw)) {
    return { ok: false, status: 400, code: "INVALID_RECIPIENT_ADDRESS", message: "recipient must be a valid 0x EVM wallet address when provided." };
  }
  if (!TRADE_TYPES.has(tradeTypeRaw)) {
    return { ok: false, status: 400, code: "INVALID_TRADE_TYPE", message: "tradeType must be EXACT_INPUT, EXACT_OUTPUT, or EXPECTED_OUTPUT." };
  }

  const user = userRaw || RELAY_FEE_RECIPIENT;
  const payload = {
    user,
    originChainId,
    destinationChainId,
    originCurrency,
    destinationCurrency,
    amount,
    tradeType: tradeTypeRaw,
    appFees: [
      {
        recipient: RELAY_FEE_RECIPIENT,
        fee: RELAY_FEE_BPS
      }
    ]
  };
  if (recipientRaw) {
    payload.recipient = recipientRaw;
  }
  return { ok: true, payload };
}

async function fetchRelayQuote(input = {}, env = {}, fetchImpl = globalThis.fetch) {
  const parsed = parseRelayQuoteParams(input);
  if (!parsed.ok) {
    return parsed;
  }

  const url = `${RELAY_API_BASE}/quote`;
  const now = Date.now();
  try {
    const res = await fetchImpl(url, {
      method: "POST",
      headers: {
        "User-Agent": USER_AGENT,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(parsed.payload)
    });

    const text = await res.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }

    if (!res.ok) {
      const errMsg = json?.message || json?.error?.message || `Relay API returned HTTP ${res.status}`;
      return {
        ok: false,
        status: res.status >= 400 && res.status < 500 ? 422 : 502,
        upstreamStatus: res.status,
        code: json?.errorCode || json?.error?.code || "RELAY_QUOTE_FAILED",
        message: errMsg,
        provider: "relay",
        fetchedAt: new Date(now).toISOString()
      };
    }

    if (!json || !json.details) {
      return {
        ok: false,
        status: 502,
        code: "MALFORMED_UPSTREAM",
        message: "Relay quote response did not contain quote details.",
        provider: "relay"
      };
    }

    return {
      ok: true,
      status: 200,
      provider: "relay",
      geoBlocked: false,
      feeBps: Number(RELAY_FEE_BPS),
      feeRecipient: RELAY_FEE_RECIPIENT,
      fetchedAt: new Date(now).toISOString(),
      requestId: json.requestId || null,
      fees: json.fees || null,
      details: json.details,
      steps: Array.isArray(json.steps) ? json.steps : [],
      quote: {
        originChainId: parsed.payload.originChainId,
        destinationChainId: parsed.payload.destinationChainId,
        originSymbol: json.details?.currencyIn?.currency?.symbol || null,
        destinationSymbol: json.details?.currencyOut?.currency?.symbol || null,
        amountIn: json.details?.currencyIn?.amount || parsed.payload.amount,
        amountInFormatted: json.details?.currencyIn?.amountFormatted || null,
        amountInUsd: json.details?.currencyIn?.amountUsd || null,
        amountOut: json.details?.currencyOut?.amount || null,
        amountOutFormatted: json.details?.currencyOut?.amountFormatted || null,
        amountOutUsd: json.details?.currencyOut?.amountUsd || null,
        minimumAmountOut: json.details?.currencyOut?.minimumAmount || null,
        rate: json.details?.rate || null,
        timeEstimateSeconds: json.details?.timeEstimate ?? null,
        totalImpactPercent: json.details?.totalImpact?.percent || null,
        appFeeAmount: json.fees?.app?.amount || null,
        appFeeFormatted: json.fees?.app?.amountFormatted || null,
        appFeeUsd: json.fees?.app?.amountUsd || null,
        gasFeeUsd: json.fees?.gas?.amountUsd || null,
        relayerFeeUsd: json.fees?.relayer?.amountUsd || null
      }
    };
  } catch (err) {
    return {
      ok: false,
      status: 502,
      code: "UPSTREAM_UNREACHABLE",
      message: err?.message || "Failed to reach Relay.link quote API.",
      provider: "relay"
    };
  }
}

function normalizeBaseUrl(env) {
  const raw = String(env?.PUBLIC_BASE_URL || DEFAULT_BASE_URL).trim();
  return raw.replace(/\/+$/, "");
}

function buildRouteMeta(pathname, baseUrl, swapPair = null) {
  const canonical = `${baseUrl}${pathname === "/" ? "/" : pathname}`;
  const siteName = APP_NAME;

  if (pathname === "/") {
    return {
      title: "MoniTools — Global Developer, AI & Multi-Chain Crypto Workbench",
      description: "Fast browser-local developer tools (LLM cost, EVM Keccak-256 decoder, Polymarket EV/Kelly, JWT/JSON, Cron/Regex) plus live 197-coin non-custodial cross-chain swap quotes.",
      canonical,
      siteName,
      appCategory: "DeveloperApplication",
      appName: "MoniTools Utility Hub"
    };
  }
  if (pathname === "/llm-cost") {
    return {
      title: "LLM Token & API Cost Calculator (GPT, Claude, Gemini, DeepSeek) — MoniTools",
      description: "Estimate prompt tokens locally and compare real daily and monthly API costs across GPT-4.1, Claude 4, Gemini 2.5, DeepSeek, and Llama with caching and batch discounts.",
      canonical,
      siteName,
      appCategory: "DeveloperApplication",
      appName: "MoniTools LLM Cost Calculator"
    };
  }
  if (pathname === "/evm-decoder") {
    return {
      title: "EVM Wei/Gwei/ETH Converter, Keccak-256 Selector & Calldata Gas Decoder — MoniTools",
      description: "Exact BigInt Wei/Gwei/ETH conversion, pure-JS Ethereum Keccak-256 4-byte function selector hashing, calldata ABI word breakdown, and gas cost across Ethereum, Base, Arbitrum, Optimism, Polygon, and BSC.",
      canonical,
      siteName,
      appCategory: "DeveloperApplication",
      appName: "MoniTools EVM Calldata & Unit Decoder"
    };
  }
  if (pathname === "/polymarket-calc") {
    return {
      title: "Polymarket Implied Odds, EV, Kelly Criterion & Arb Calculator — MoniTools",
      description: "Convert prediction market share prices into implied odds, compute expected value and fractional Kelly position sizing, and calculate multi-outcome Dutch-book arbitrage splits.",
      canonical,
      siteName,
      appCategory: "FinanceApplication",
      appName: "MoniTools Prediction Market Calculator"
    };
  }
  if (pathname === "/dev-utils") {
    return {
      title: "Local JWT Decoder, JSON Formatter, Base64/Hex & Unix Timestamp Tool — MoniTools",
      description: "100% browser-local privacy-first developer utilities: inspect JWT headers/claims, format and sort JSON, convert UTF-8 Base64/Hex, and parse Unix timestamps with zero server logging.",
      canonical,
      siteName,
      appCategory: "DeveloperApplication",
      appName: "MoniTools Local Dev Utils"
    };
  }
  if (pathname === "/cron-regex") {
    return {
      title: "Cron Expression Explainer (Next 10 UTC Runs) & Regex Tester — MoniTools",
      description: "Decode 5-field cron schedules into plain English with exact next 10 UTC execution times and test JavaScript regular expressions with capture groups and replacements.",
      canonical,
      siteName,
      appCategory: "DeveloperApplication",
      appName: "MoniTools Cron & Regex Lab"
    };
  }
  if (pathname === "/swap") {
    return {
      title: "197-Coin Non-Custodial Cross-Chain Swap Quotes (BTC, ETH, USDT, TON, SOL) — MoniTools",
      description: "Live SideShift v2 non-custodial cross-chain swap quotes across 197 coins including Bitcoin, Ethereum, USDT, USDC, TON, Litecoin, Solana, Base, and Arbitrum with zero KYC.",
      canonical,
      siteName,
      appCategory: "FinanceApplication",
      appName: "MoniTools Cross-Chain Swap Desk"
    };
  }
  if (swapPair) {
    return {
      title: `Swap ${swapPair.fromTicker} (${swapPair.fromNetwork}) to ${swapPair.toTicker} (${swapPair.toNetwork}) — Live Non-Custodial Rate | MoniTools`,
      description: `Live SideShift v2 exchange rate, deposit limits, and non-custodial swap preview for ${swapPair.fromTicker} on ${swapPair.fromNetwork} to ${swapPair.toTicker} on ${swapPair.toNetwork}. Zero account signup.`,
      canonical,
      siteName,
      appCategory: "FinanceApplication",
      appName: `MoniTools ${swapPair.fromTicker} to ${swapPair.toTicker} Swap`
    };
  }
  if (pathname === "/tma") {
    return {
      title: "MoniTools Telegram Mini App — Cross-Chain Swap, Polymarket & LLM Calc",
      description: "Compact Telegram Mini App combining live BTC/ETH/TON/SOL cross-chain swap quotes, Polymarket EV/Kelly math, and LLM API cost estimation.",
      canonical,
      siteName,
      appCategory: "UtilitiesApplication",
      appName: "MoniTools Telegram Mini App"
    };
  }
  return {
    title: "Not Found — MoniTools",
    description: "The requested MoniTools utility route was not found.",
    canonical,
    siteName,
    appCategory: "UtilitiesApplication",
    appName: APP_NAME
  };
}

function buildJsonLd(meta) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.appName,
    url: meta.canonical,
    description: meta.description,
    applicationCategory: meta.appCategory,
    operatingSystem: "Any",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    publisher: {
      "@type": "Organization",
      name: APP_NAME,
      url: DEFAULT_BASE_URL
    }
  });
}

function buildSitemapXml(baseUrl) {
  const today = "2026-12-13";
  const staticRoutes = [
    { path: "/", priority: "1.0", freq: "daily" },
    { path: "/llm-cost", priority: "0.9", freq: "weekly" },
    { path: "/evm-decoder", priority: "0.9", freq: "weekly" },
    { path: "/polymarket-calc", priority: "0.9", freq: "weekly" },
    { path: "/dev-utils", priority: "0.9", freq: "weekly" },
    { path: "/cron-regex", priority: "0.9", freq: "weekly" },
    { path: "/swap", priority: "0.9", freq: "hourly" },
    { path: "/tma", priority: "0.7", freq: "weekly" }
  ];
  const pairRoutes = SWAP_PAIRS.map((p) => ({
    path: `/swap/${p.slug}`,
    priority: "0.8",
    freq: "hourly"
  }));
  const all = [...staticRoutes, ...pairRoutes];
  const urls = all
    .map(
      (r) =>
        `  <url>\n    <loc>${baseUrl}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${r.freq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function buildRobotsTxt(baseUrl) {
  return `User-agent: *\nAllow: /\nDisallow: /api/shift\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
}

function buildLlmsTxt(baseUrl) {
  const toolLines = TOOLS.map((t) => `- [${t.name}](${baseUrl}${t.path}): ${t.tagline}`).join("\n");
  const pairLines = SWAP_PAIRS.slice(0, 12)
    .map((p) => `- [${p.fromTicker} (${p.fromNetwork}) -> ${p.toTicker} (${p.toNetwork})](${baseUrl}/swap/${p.slug})`)
    .join("\n");
  const ecoLines = ECOSYSTEM_LINKS.map((e) => `- [${e.name}](${e.url}): ${e.summary}`).join("\n");

  return `# ${APP_NAME}

> Global developer, AI, and multi-chain crypto utility workbench with browser-local calculators and live non-custodial SideShift v2 cross-chain swap quotes across 197 coins.

## Core Utility Routes
${toolLines}
- [Telegram Mini App](${baseUrl}/tma): Compact mobile UI combining BTC/ETH/TON/SOL swap quotes, Polymarket EV/Kelly math, and LLM API cost estimation.

## Popular Non-Custodial Swap Corridors (${SWAP_PAIRS.length} curated pages)
${pairLines}

## Read-Only & Shift APIs
- GET ${baseUrl}/api/health — Service version, tool count, and affiliate/Adsgram runtime status.
- GET ${baseUrl}/api/affiliate-status — SideShift auth mode (ed25519 / legacy / none) and Relay fallback availability (never exposes secrets).
- GET ${baseUrl}/api/pair?from=btc-bitcoin&to=usdt-ethereum — Live SideShift v2 rate, min, max, and networks (30s edge cache).
- GET ${baseUrl}/api/coins — Live SideShift v2 197-coin network directory (5m edge cache).
- POST ${baseUrl}/api/shift — Creates a variable or fixed non-custodial SideShift order when SIDESHIFT_AFFILIATE_ID is configured (returns HTTP 503 AFFILIATE_NOT_CONFIGURED in preview mode).
- POST / GET ${baseUrl}/api/relay-quote — Permissionless 59-chain EVM bridge/swap quote via Relay.link (25 bps app fee, zero geo-block).

## Sister Services
${ecoLines}
`;
}

const STYLE_CSS = ":root {\n  --bg: #0b0d10;\n  --surface: #12161b;\n  --surface-raised: #171c23;\n  --inset: #0d1014;\n  --border: #232a34;\n  --border-strong: #323c4a;\n  --ink: #eef1f4;\n  --ink-secondary: #a5b1c0;\n  --ink-muted: #8592a3;\n  --accent: #f59e0b;\n  --accent-hover: #fbbf24;\n  --accent-ink: #0b0d10;\n  --accent-soft: rgba(245, 158, 11, 0.12);\n  --good: #10b981;\n  --good-soft: rgba(16, 185, 129, 0.12);\n  --bad: #f43f5e;\n  --bad-soft: rgba(244, 63, 94, 0.12);\n  --font-sans: \"IBM Plex Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif;\n  --font-mono: \"IBM Plex Mono\", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n  --radius: 10px;\n  --radius-sm: 6px;\n  --ease: cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\nhtml {\n  background: var(--bg);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 15px;\n  line-height: 1.55;\n  -webkit-font-smoothing: antialiased;\n  text-rendering: optimizeLegibility;\n}\n\nbody {\n  margin: 0;\n  min-height: 100vh;\n  background: var(--bg);\n  color: var(--ink);\n  display: flex;\n  flex-direction: column;\n}\n\n::selection {\n  background: rgba(245, 158, 11, 0.28);\n  color: var(--ink);\n}\n\ninput, textarea, select {\n  caret-color: var(--accent);\n}\n\n:focus-visible {\n  outline: 2px solid var(--accent);\n  outline-offset: 2px;\n}\n\n::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n::-webkit-scrollbar-track {\n  background: var(--bg);\n}\n::-webkit-scrollbar-thumb {\n  background: var(--border-strong);\n  border-radius: 4px;\n}\n\na {\n  color: var(--ink);\n  text-decoration: none;\n  text-underline-offset: 3px;\n}\na:hover {\n  color: var(--accent-hover);\n}\n\n.mono {\n  font-family: var(--font-mono);\n  font-variant-numeric: tabular-nums;\n}\n\n.num {\n  font-variant-numeric: tabular-nums;\n}\n\n/* --- Top Navigation --- */\n.site-header {\n  position: sticky;\n  top: 0;\n  z-index: 40;\n  background: rgba(11, 13, 16, 0.94);\n  backdrop-filter: blur(8px);\n  border-bottom: 1px solid var(--border);\n}\n\n.header-inner {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 20px;\n  min-height: 58px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}\n\n.brand {\n  display: inline-flex;\n  align-items: center;\n  gap: 9px;\n  font-weight: 600;\n  font-size: 15px;\n  letter-spacing: -0.02em;\n  white-space: nowrap;\n  flex-shrink: 0;\n}\n\n.brand-mark {\n  width: 22px;\n  height: 22px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 1px solid var(--accent);\n  border-radius: 5px;\n  color: var(--accent);\n}\n\n.nav-links {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  overflow-x: auto;\n  scrollbar-width: none;\n  padding: 4px 0;\n}\n.nav-links::-webkit-scrollbar {\n  display: none;\n}\n\n.nav-link {\n  padding: 6px 10px;\n  border-radius: var(--radius-sm);\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--ink-secondary);\n  white-space: nowrap;\n  transition: color 140ms var(--ease), background-color 140ms var(--ease);\n}\n.nav-link:hover {\n  color: var(--ink);\n  background: var(--surface);\n}\n.nav-link.active {\n  color: var(--accent-ink);\n  background: var(--accent);\n  font-weight: 600;\n}\n\n/* --- Layout Shell --- */\n.container {\n  width: 100%;\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 32px 20px 64px;\n  flex: 1;\n}\n\n.page-head {\n  margin-bottom: 28px;\n  padding-bottom: 20px;\n  border-bottom: 1px solid var(--border);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 16px;\n}\n\n.page-head h1 {\n  margin: 0 0 8px;\n  font-size: clamp(1.65rem, 2.8vw, 2.35rem);\n  font-weight: 600;\n  line-height: 1.15;\n  letter-spacing: -0.025em;\n  text-wrap: balance;\n}\n\n.page-lead {\n  margin: 0;\n  max-width: 68ch;\n  color: var(--ink-secondary);\n  font-size: 15px;\n}\n\n.head-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  align-items: center;\n}\n\n.tag {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 10px;\n  border: 1px solid var(--border);\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--ink-secondary);\n  background: var(--surface);\n  white-space: nowrap;\n}\n.tag.live {\n  border-color: rgba(16, 185, 129, 0.35);\n  color: var(--good);\n  background: var(--good-soft);\n}\n.tag.amber {\n  border-color: rgba(245, 158, 11, 0.35);\n  color: var(--accent-hover);\n  background: var(--accent-soft);\n}\n\n.dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n  display: inline-block;\n}\n\n/* --- Structural Grids --- */\n.split-home {\n  display: grid;\n  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);\n  gap: 24px;\n  align-items: start;\n}\n\n.grid-2 {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 20px;\n  align-items: start;\n}\n\n.grid-3 {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 14px;\n}\n\n.stack {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n.panel {\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  padding: 20px;\n  min-width: 0;\n}\n\n.panel-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 16px;\n  padding-bottom: 12px;\n  border-bottom: 1px solid var(--border);\n}\n\n.panel-header h2, .section-title {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 600;\n  letter-spacing: -0.015em;\n  color: var(--ink);\n}\n\n.section-block {\n  margin-top: 36px;\n}\n\n.section-bar {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 14px;\n}\n\n/* --- Tool Index Ledger (Editorial Rows, Not Slop Cards) --- */\n.ledger {\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  background: var(--surface);\n  overflow: hidden;\n}\n\n.ledger-row {\n  display: grid;\n  grid-template-columns: 34px minmax(0, 1fr) auto;\n  gap: 14px;\n  align-items: center;\n  padding: 16px 18px;\n  border-bottom: 1px solid var(--border);\n  transition: background-color 140ms var(--ease);\n}\n.ledger-row:last-child {\n  border-bottom: 0;\n}\n.ledger-row:hover {\n  background: var(--surface-raised);\n}\n.ledger-row:hover .ledger-title {\n  color: var(--accent-hover);\n}\n\n.ledger-icon {\n  width: 34px;\n  height: 34px;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--border-strong);\n  background: var(--inset);\n  color: var(--accent);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n\n.ledger-title {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--ink);\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 3px;\n}\n\n.ledger-cat {\n  font-size: 11px;\n  font-family: var(--font-mono);\n  color: var(--ink-muted);\n  border: 1px solid var(--border);\n  padding: 1px 7px;\n  border-radius: 4px;\n}\n\n.ledger-desc {\n  font-size: 13px;\n  color: var(--ink-secondary);\n  margin: 0;\n}\n\n.ledger-arrow {\n  color: var(--ink-muted);\n  font-family: var(--font-mono);\n  font-size: 13px;\n  white-space: nowrap;\n}\n\n/* --- Forms & Controls --- */\n.field-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.field-grid-3 {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n}\n\n.field label {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--ink-secondary);\n  display: flex;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.field-hint {\n  font-size: 12px;\n  color: var(--ink-muted);\n}\n\ninput[type=\"text\"],\ninput[type=\"number\"],\nselect,\ntextarea {\n  width: 100%;\n  background: var(--inset);\n  border: 1px solid var(--border-strong);\n  border-radius: var(--radius-sm);\n  color: var(--ink);\n  font-family: var(--font-mono);\n  font-size: 13.5px;\n  padding: 9px 11px;\n  transition: border-color 140ms var(--ease);\n  min-width: 0;\n}\n\ninput[type=\"text\"]:focus,\ninput[type=\"number\"]:focus,\nselect:focus,\ntextarea:focus {\n  border-color: var(--accent);\n  outline: none;\n}\n\ntextarea {\n  resize: vertical;\n  min-height: 92px;\n  line-height: 1.5;\n}\n\ninput[type=\"range\"] {\n  width: 100%;\n  accent-color: var(--accent);\n}\n\n.btn-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  align-items: center;\n}\n\n.btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 8px 14px;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--border-strong);\n  background: var(--surface-raised);\n  color: var(--ink);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 140ms var(--ease), border-color 140ms var(--ease), color 140ms var(--ease);\n}\n.btn:hover {\n  border-color: var(--accent);\n  color: var(--accent-hover);\n}\n.btn-primary {\n  background: var(--accent);\n  border-color: var(--accent);\n  color: var(--accent-ink);\n  font-weight: 600;\n}\n.btn-primary:hover {\n  background: var(--accent-hover);\n  border-color: var(--accent-hover);\n  color: var(--accent-ink);\n}\n.btn-sm {\n  padding: 5px 10px;\n  font-size: 12px;\n}\n.btn[disabled] {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n\n.chip-row {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.chip {\n  padding: 4px 10px;\n  border-radius: 999px;\n  border: 1px solid var(--border);\n  background: var(--inset);\n  color: var(--ink-secondary);\n  font-family: var(--font-mono);\n  font-size: 12px;\n  cursor: pointer;\n  transition: border-color 140ms var(--ease), color 140ms var(--ease);\n}\n.chip:hover, .chip.active {\n  border-color: var(--accent);\n  color: var(--accent-hover);\n}\n\n/* --- Metric Strip & Readouts --- */\n.stat-strip {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 10px;\n  margin: 14px 0;\n}\n\n.split-home .stat-strip,\n.grid-2 .stat-strip {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n\n.split-home .swap-amount-row {\n  grid-template-columns: minmax(0, 1fr);\n}\n\n.stat-cell {\n  background: var(--inset);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-sm);\n  padding: 11px 12px;\n  min-width: 0;\n}\n\n.stat-label {\n  font-size: 11.5px;\n  color: var(--ink-muted);\n  margin-bottom: 4px;\n}\n\n.stat-val {\n  font-family: var(--font-mono);\n  font-variant-numeric: tabular-nums;\n  font-size: 16px;\n  font-weight: 600;\n  color: var(--ink);\n  overflow-wrap: anywhere;\n}\n.stat-val.good { color: var(--good); }\n.stat-val.bad { color: var(--bad); }\n.stat-val.amber { color: var(--accent-hover); }\n\n/* --- Code / Output Blocks --- */\n.code-out {\n  margin: 0;\n  padding: 12px 14px;\n  background: var(--inset);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-sm);\n  font-family: var(--font-mono);\n  font-size: 12.5px;\n  line-height: 1.55;\n  color: var(--ink);\n  overflow-x: auto;\n  overflow-wrap: anywhere;\n  white-space: pre-wrap;\n}\n\n.status-banner {\n  padding: 11px 13px;\n  border-radius: var(--radius-sm);\n  border: 1px solid var(--border);\n  background: var(--inset);\n  font-size: 13px;\n  color: var(--ink-secondary);\n}\n.status-banner.good {\n  border-color: rgba(16, 185, 129, 0.4);\n  background: var(--good-soft);\n  color: #a7f3d0;\n}\n.status-banner.bad {\n  border-color: rgba(244, 63, 94, 0.4);\n  background: var(--bad-soft);\n  color: #fecdd3;\n}\n.status-banner.amber {\n  border-color: rgba(245, 158, 11, 0.35);\n  background: var(--accent-soft);\n  color: #fde68a;\n}\n\n/* --- Tables --- */\n.table-wrap {\n  width: 100%;\n  overflow-x: auto;\n  -webkit-overflow-scrolling: touch;\n  border: 1px solid var(--border);\n  border-radius: var(--radius-sm);\n  background: var(--inset);\n}\n\ntable {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 13px;\n}\n\nth, td {\n  padding: 9px 12px;\n  text-align: left;\n  border-bottom: 1px solid var(--border);\n  vertical-align: middle;\n}\n\nth {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--ink-muted);\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  background: var(--surface);\n  white-space: nowrap;\n}\n\ntr:last-child td {\n  border-bottom: 0;\n}\n\ntd.num, th.num {\n  text-align: right;\n  font-family: var(--font-mono);\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n\ntr.highlight-row td {\n  background: rgba(245, 158, 11, 0.08);\n}\n\n/* --- Swap Pair Directory Grid --- */\n.pair-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));\n  gap: 10px;\n}\n\n.pair-link {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 12px 14px;\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-sm);\n  transition: border-color 140ms var(--ease), background-color 140ms var(--ease);\n}\n.pair-link:hover {\n  border-color: var(--accent);\n  background: var(--surface-raised);\n}\n.pair-link-title {\n  font-family: var(--font-mono);\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--ink);\n}\n.pair-link-sub {\n  font-size: 12px;\n  color: var(--ink-muted);\n}\n\n.quote-flash {\n  animation: ratePulse 420ms var(--ease);\n}\n@keyframes ratePulse {\n  0% { color: var(--accent-hover); }\n  100% { color: var(--ink); }\n}\n\n/* --- Tabs (Dev Utils & TMA) --- */\n.tab-bar {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 16px;\n  padding: 4px;\n  background: var(--inset);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-sm);\n}\n\n.tab-btn {\n  flex: 1 1 auto;\n  padding: 8px 12px;\n  border: 0;\n  border-radius: 4px;\n  background: transparent;\n  color: var(--ink-secondary);\n  font-family: var(--font-sans);\n  font-size: 13px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background-color 140ms var(--ease), color 140ms var(--ease);\n}\n.tab-btn:hover {\n  color: var(--ink);\n}\n.tab-btn.active {\n  background: var(--accent);\n  color: var(--accent-ink);\n  font-weight: 600;\n}\n\n.tab-panel {\n  display: none;\n}\n.tab-panel.active {\n  display: block;\n}\n\n.swap-mode-bar {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n  margin-bottom: 14px;\n  padding: 4px;\n  background: var(--inset);\n  border: 1px solid var(--border);\n  border-radius: var(--radius-sm);\n}\n\n.swap-mode-btn {\n  appearance: none;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--ink-secondary);\n  font-family: var(--font-sans);\n  font-size: 0.84rem;\n  font-weight: 600;\n  padding: 9px 12px;\n  border-radius: 5px;\n  cursor: pointer;\n  text-align: left;\n  transition: background 140ms var(--ease), color 140ms var(--ease), border-color 140ms var(--ease);\n}\n\n.swap-mode-btn:hover {\n  color: var(--ink);\n  background: rgba(255, 255, 255, 0.03);\n}\n\n.swap-mode-btn.active {\n  background: var(--surface-raised);\n  color: var(--ink);\n  border-color: var(--accent);\n}\n\n.swap-mode-btn .mode-sub {\n  display: block;\n  font-family: var(--font-mono);\n  font-size: 0.72rem;\n  font-weight: 400;\n  color: var(--ink-muted);\n  margin-top: 2px;\n}\n\n.swap-mode-btn.active .mode-sub {\n  color: var(--accent);\n}\n\n[data-swap-pane][hidden] {\n  display: none !important;\n}\n\n@media (max-width: 640px) {\n  .swap-mode-bar {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n\n/* --- Ecosystem Cross-Links Rail --- */\n.eco-strip {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 14px;\n}\n\n.eco-item {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 16px 18px;\n  background: var(--surface);\n  border: 1px solid var(--border);\n  border-radius: var(--radius);\n  transition: border-color 140ms var(--ease);\n}\n.eco-item:hover {\n  border-color: var(--accent);\n}\n.eco-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n}\n.eco-name {\n  font-weight: 600;\n  font-size: 15px;\n  color: var(--ink);\n}\n.eco-desc {\n  margin: 0;\n  font-size: 13px;\n  color: var(--ink-secondary);\n}\n\n/* --- Regex Highlight --- */\nmark.rx-hit {\n  background: rgba(245, 158, 11, 0.32);\n  color: var(--ink);\n  border-bottom: 1px solid var(--accent);\n  border-radius: 2px;\n  padding: 0 1px;\n}\n\n/* --- Footer --- */\n.site-footer {\n  border-top: 1px solid var(--border);\n  background: var(--surface);\n  margin-top: auto;\n}\n\n.footer-inner {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  font-size: 12.5px;\n  color: var(--ink-muted);\n}\n\n.footer-links {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 14px;\n}\n.footer-links a {\n  color: var(--ink-secondary);\n}\n.footer-links a:hover {\n  color: var(--accent-hover);\n}\n\n/* --- Telegram Mini App Compact Mode --- */\nbody.tma-mode .container {\n  max-width: 500px;\n  padding: 14px 14px 36px;\n}\nbody.tma-mode .panel {\n  padding: 15px;\n}\n\nbody.tma-mode .header-inner {\n  flex-direction: row;\n  align-items: center;\n  justify-content: space-between;\n  padding: 6px 14px;\n}\n\n/* --- Responsive Breakpoints --- */\n@media (max-width: 960px) {\n  .split-home,\n  .grid-2,\n  .eco-strip {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n\n@media (max-width: 640px) {\n  .header-inner {\n    padding: 8px 14px;\n    flex-direction: column;\n    align-items: stretch;\n    gap: 8px;\n  }\n  .nav-links {\n    width: 100%;\n  }\n  .container {\n    padding: 20px 14px 44px;\n  }\n  .field-grid,\n  .field-grid-3,\n  .grid-3 {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .ledger-row {\n    grid-template-columns: 30px minmax(0, 1fr);\n    padding: 14px;\n  }\n  .ledger-arrow {\n    display: none;\n  }\n  .panel {\n    padding: 16px;\n  }\n}\n";
const CLIENT_JS = "(function () {\n\n\"use strict\";\n\n// Pure zero-dependency deterministic calculators shared between Worker tests, SSR, and browser client.\n\n// --- 1. LLM Token & API Cost Calculator ---\nfunction estimateTokens(text) {\n  const str = String(text || \"\");\n  if (!str.trim()) return { chars: 0, words: 0, tokens: 0 };\n  const chars = str.length;\n  const words = str.trim().split(/\\s+/).length;\n  const cjkMatches = str.match(/[\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff\\uac00-\\ud7af]/g);\n  const cjkCount = cjkMatches ? cjkMatches.length : 0;\n  const symbolMatches = str.match(/[{}[\\]();:=<>.,/\\\\|\"'`~!@#$%^&*+-]/g);\n  const symbolCount = symbolMatches ? symbolMatches.length : 0;\n  const nonCjkChars = Math.max(0, chars - cjkCount);\n  const tokens = Math.max(1, Math.round(nonCjkChars / 4 + cjkCount * 0.7 + symbolCount * 0.12));\n  return { chars, words, tokens };\n}\n\nfunction calculateLlmCosts({\n  inputTokens = 2000,\n  outputTokens = 600,\n  requestsPerDay = 1000,\n  cacheHitPct = 0,\n  batchMode = false,\n  models = []\n}) {\n  const inp = Math.max(0, Number(inputTokens) || 0);\n  const out = Math.max(0, Number(outputTokens) || 0);\n  const reqs = Math.max(0, Number(requestsPerDay) || 0);\n  const cacheRatio = Math.min(1, Math.max(0, (Number(cacheHitPct) || 0) / 100));\n\n  const rows = models.map((m) => {\n    const mult = batchMode && m.batchDiscount > 0 ? 1 - m.batchDiscount : 1;\n    const uncachedInputCost = ((inp * (1 - cacheRatio)) / 1_000_000) * m.inputPer1M * mult;\n    const cachedInputCost = ((inp * cacheRatio) / 1_000_000) * m.cachedPer1M * mult;\n    const outputCost = (out / 1_000_000) * m.outputPer1M * mult;\n    const perRequest = uncachedInputCost + cachedInputCost + outputCost;\n    const daily = perRequest * reqs;\n    const monthly = daily * 30;\n    const annual = daily * 365;\n    const baselinePerReq = (inp / 1_000_000) * m.inputPer1M + (out / 1_000_000) * m.outputPer1M;\n    const savingsPct = baselinePerReq > 0 ? ((baselinePerReq - perRequest) / baselinePerReq) * 100 : 0;\n    return {\n      ...m,\n      perRequest,\n      daily,\n      monthly,\n      annual,\n      savingsPct,\n      batchApplied: Boolean(batchMode && m.batchDiscount > 0)\n    };\n  });\n\n  rows.sort((a, b) => a.monthly - b.monthly);\n  return rows;\n}\n\n// --- 2. Pure-JS Ethereum Keccak-256 (Keccak-f[1600], 0x01 pad) ---\nconst KECCAK_RC = [\n  0x0000000000000001n, 0x0000000000008082n, 0x800000000000808an, 0x8000000080008000n,\n  0x000000000000808bn, 0x0000000080000001n, 0x8000000080008081n, 0x8000000000008009n,\n  0x000000000000008an, 0x0000000000000088n, 0x0000000080008009n, 0x000000008000000an,\n  0x000000008000808bn, 0x800000000000008bn, 0x8000000000008089n, 0x8000000000008003n,\n  0x8000000000008002n, 0x8000000000000080n, 0x000000000000800an, 0x800000008000000an,\n  0x8000000080008081n, 0x8000000000008080n, 0x0000000080000001n, 0x8000000080008008n\n];\nconst KECCAK_ROTC = [\n  1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 2, 14,\n  27, 41, 56, 8, 25, 43, 62, 18, 39, 61, 20, 44\n];\nconst KECCAK_PILN = [\n  10, 7, 11, 17, 18, 3, 5, 16, 8, 21, 24, 4,\n  15, 23, 19, 13, 12, 2, 20, 14, 22, 9, 6, 1\n];\nconst MASK64 = 0xffffffffffffffffn;\n\nfunction rotl64(x, n) {\n  const shift = BigInt(n);\n  return ((x << shift) | (x >> (64n - shift))) & MASK64;\n}\n\nfunction keccakF1600(st) {\n  const bc = new Array(5);\n  for (let round = 0; round < 24; round++) {\n    for (let i = 0; i < 5; i++) {\n      bc[i] = st[i] ^ st[i + 5] ^ st[i + 10] ^ st[i + 15] ^ st[i + 20];\n    }\n    for (let i = 0; i < 5; i++) {\n      const t = bc[(i + 4) % 5] ^ rotl64(bc[(i + 1) % 5], 1);\n      for (let j = 0; j < 25; j += 5) st[j + i] ^= t;\n    }\n    let t = st[1];\n    for (let i = 0; i < 24; i++) {\n      const j = KECCAK_PILN[i];\n      bc[0] = st[j];\n      st[j] = rotl64(t, KECCAK_ROTC[i]);\n      t = bc[0];\n    }\n    for (let j = 0; j < 25; j += 5) {\n      for (let i = 0; i < 5; i++) bc[i] = st[j + i];\n      for (let i = 0; i < 5; i++) {\n        st[j + i] ^= (~bc[(i + 1) % 5] & MASK64) & bc[(i + 2) % 5];\n      }\n    }\n    st[0] ^= KECCAK_RC[round];\n  }\n}\n\nfunction keccak256Hex(input) {\n  const bytes = input instanceof Uint8Array\n    ? input\n    : new TextEncoder().encode(String(input ?? \"\"));\n  const rate = 136; // 1088 bits\n  const st = new Array(25).fill(0n);\n\n  let offset = 0;\n  while (offset + rate <= bytes.length) {\n    for (let i = 0; i < rate; i += 8) {\n      let lane = 0n;\n      for (let b = 0; b < 8; b++) lane |= BigInt(bytes[offset + i + b]) << BigInt(b * 8);\n      st[i >> 3] ^= lane;\n    }\n    keccakF1600(st);\n    offset += rate;\n  }\n\n  const block = new Uint8Array(rate);\n  const rem = bytes.length - offset;\n  for (let i = 0; i < rem; i++) block[i] = bytes[offset + i];\n  block[rem] ^= 0x01; // Ethereum Keccak-256 padding (distinct from NIST SHA3 0x06)\n  block[rate - 1] ^= 0x80;\n\n  for (let i = 0; i < rate; i += 8) {\n    let lane = 0n;\n    for (let b = 0; b < 8; b++) lane |= BigInt(block[i + b]) << BigInt(b * 8);\n    st[i >> 3] ^= lane;\n  }\n  keccakF1600(st);\n\n  let hex = \"\";\n  for (let i = 0; i < 4; i++) {\n    let lane = st[i];\n    for (let b = 0; b < 8; b++) {\n      hex += Number((lane >> BigInt(b * 8)) & 0xffn).toString(16).padStart(2, \"0\");\n    }\n  }\n  return hex;\n}\n\nfunction computeSelector(signature) {\n  const normalized = String(signature || \"\").trim().replace(/\\s+/g, \"\");\n  if (!normalized) return { normalized: \"\", selector: \"\", hash: \"\" };\n  const hash = keccak256Hex(normalized);\n  return {\n    normalized,\n    selector: \"0x\" + hash.slice(0, 8),\n    hash: \"0x\" + hash\n  };\n}\n\n// --- 3. Exact BigInt EVM Unit Converter & Calldata Gas Analyzer ---\nfunction parseDecimalToBigInt(raw, decimals) {\n  const cleaned = String(raw ?? \"\").trim().replace(/,/g, \"\");\n  if (!cleaned || !/^\\d*(\\.\\d*)?$/.test(cleaned) || cleaned === \".\") {\n    throw new Error(\"Enter a valid non-negative decimal number.\");\n  }\n  const [wholePart = \"0\", fracPart = \"\"] = cleaned.split(\".\");\n  const whole = wholePart || \"0\";\n  if (fracPart.length > decimals) {\n    throw new Error(`Too many decimal places (max ${decimals} for this unit).`);\n  }\n  const paddedFrac = fracPart.padEnd(decimals, \"0\");\n  return BigInt(whole + paddedFrac);\n}\n\nfunction formatBigIntDecimal(value, decimals) {\n  const str = value.toString().padStart(decimals + 1, \"0\");\n  if (decimals === 0) return str;\n  const whole = str.slice(0, -decimals);\n  const frac = str.slice(-decimals).replace(/0+$/, \"\");\n  return frac ? `${whole}.${frac}` : whole;\n}\n\nfunction convertEvmUnits(valueStr, unit = \"eth\") {\n  let wei;\n  if (unit === \"wei\") {\n    wei = parseDecimalToBigInt(valueStr, 0);\n  } else if (unit === \"gwei\") {\n    wei = parseDecimalToBigInt(valueStr, 9);\n  } else if (unit === \"eth\") {\n    wei = parseDecimalToBigInt(valueStr, 18);\n  } else {\n    throw new Error(\"Unknown unit. Expected wei, gwei, or eth.\");\n  }\n  return {\n    wei: wei.toString(),\n    gwei: formatBigIntDecimal(wei, 9),\n    eth: formatBigIntDecimal(wei, 18)\n  };\n}\n\nfunction analyzeCalldata(hexStr, { gasPriceGwei = 12, nativeUsd = 2600, extraGas = 0, selectorRegistry = {} } = {}) {\n  const raw = String(hexStr || \"\").trim();\n  const clean = raw.startsWith(\"0x\") || raw.startsWith(\"0X\") ? raw.slice(2) : raw;\n  if (clean && !/^[0-9a-fA-F]+$/.test(clean)) {\n    throw new Error(\"Calldata must be valid hexadecimal (0-9, a-f).\");\n  }\n  if (clean.length % 2 !== 0) {\n    throw new Error(\"Calldata hex string must have an even number of characters.\");\n  }\n  const lower = clean.toLowerCase();\n  const byteLength = lower.length / 2;\n  let zeroBytes = 0;\n  let nonZeroBytes = 0;\n  for (let i = 0; i < lower.length; i += 2) {\n    if (lower[i] === \"0\" && lower[i + 1] === \"0\") zeroBytes++;\n    else nonZeroBytes++;\n  }\n  const selectorHex = lower.length >= 8 ? lower.slice(0, 8) : \"\";\n  const selector = selectorHex ? \"0x\" + selectorHex : \"\";\n  const matchedSignature = selectorHex ? selectorRegistry[selectorHex] || null : null;\n\n  const argsHex = lower.length > 8 ? lower.slice(8) : \"\";\n  const words = [];\n  for (let i = 0; i < argsHex.length; i += 64) {\n    const chunk = argsHex.slice(i, i + 64);\n    const isAddress = chunk.length === 64 && chunk.startsWith(\"000000000000000000000000\") && !/^0+$/.test(chunk.slice(24));\n    let asUint = \"\";\n    try {\n      asUint = BigInt(\"0x\" + chunk).toString();\n    } catch {\n      asUint = \"\";\n    }\n    words.push({\n      index: words.length,\n      hex: \"0x\" + chunk,\n      addressGuess: isAddress ? \"0x\" + chunk.slice(24) : null,\n      uint: asUint\n    });\n  }\n\n  const calldataGas = zeroBytes * 4 + nonZeroBytes * 16;\n  const intrinsicGas = 21000 + calldataGas;\n  const totalGas = intrinsicGas + Math.max(0, Math.round(Number(extraGas) || 0));\n  const gwei = Math.max(0, Number(gasPriceGwei) || 0);\n  const usd = Math.max(0, Number(nativeUsd) || 0);\n  const nativeCost = (totalGas * gwei) / 1e9;\n  const usdCost = nativeCost * usd;\n\n  return {\n    byteLength,\n    zeroBytes,\n    nonZeroBytes,\n    selector,\n    matchedSignature,\n    words,\n    calldataGas,\n    intrinsicGas,\n    totalGas,\n    nativeCost,\n    usdCost\n  };\n}\n\n// --- 4. Prediction Market EV, Odds, Kelly & Multi-Outcome Arb ---\nfunction calculatePolymarket({\n  price = 0.55,\n  trueProbPct = 62,\n  stakeUsd = 100,\n  bankrollUsd = 1000,\n  feeBps = 0\n}) {\n  const p = Number(price);\n  const q = Number(trueProbPct) / 100;\n  const stake = Math.max(0, Number(stakeUsd) || 0);\n  const bankroll = Math.max(0, Number(bankrollUsd) || 0);\n  const feeRate = Math.max(0, Number(feeBps) || 0) / 10000;\n\n  if (!(p > 0 && p < 1)) throw new Error(\"Share price must be strictly between 0.01 and 0.99.\");\n  if (!(q >= 0 && q <= 1)) throw new Error(\"Estimated probability must be between 0% and 100%.\");\n\n  const effectiveCost = Math.min(0.9999, p * (1 + feeRate));\n  const impliedProbPct = p * 100;\n  const edgePct = (q - effectiveCost) * 100;\n  const decimalOdds = 1 / effectiveCost;\n  const netOddsB = decimalOdds - 1;\n  const americanOdds = p >= 0.5\n    ? Math.round((-p / (1 - p)) * 100)\n    : Math.round(((1 - p) / p) * 100);\n\n  const shares = stake / effectiveCost;\n  const payoutIfWin = shares;\n  const netProfitIfWin = payoutIfWin - stake;\n  const evUsd = q * netProfitIfWin - (1 - q) * stake;\n  const roiPct = stake > 0 ? (evUsd / stake) * 100 : (q / effectiveCost - 1) * 100;\n\n  const rawKelly = netOddsB > 0 ? (netOddsB * q - (1 - q)) / netOddsB : 0;\n  const fullKellyFrac = Math.max(0, Math.min(1, rawKelly));\n  const halfKellyFrac = fullKellyFrac / 2;\n  const quarterKellyFrac = fullKellyFrac / 4;\n\n  return {\n    impliedProbPct,\n    edgePct,\n    decimalOdds,\n    americanOdds: americanOdds > 0 ? `+${americanOdds}` : `${americanOdds}`,\n    shares,\n    payoutIfWin,\n    netProfitIfWin,\n    evUsd,\n    roiPct,\n    fullKellyPct: fullKellyFrac * 100,\n    halfKellyPct: halfKellyFrac * 100,\n    quarterKellyPct: quarterKellyFrac * 100,\n    fullKellyUsd: bankroll * fullKellyFrac,\n    halfKellyUsd: bankroll * halfKellyFrac,\n    quarterKellyUsd: bankroll * quarterKellyFrac\n  };\n}\n\nfunction calculateMultiOutcomeArb(outcomes, totalStakeUsd = 1000) {\n  const valid = (outcomes || [])\n    .map((o, i) => ({\n      label: String(o.label || `Outcome ${i + 1}`),\n      price: Number(o.price)\n    }))\n    .filter((o) => Number.isFinite(o.price) && o.price > 0 && o.price < 1);\n\n  if (valid.length < 2) {\n    throw new Error(\"Provide at least 2 valid outcomes priced between 0.01 and 0.99.\");\n  }\n  const sumProb = valid.reduce((acc, o) => acc + o.price, 0);\n  const overroundPct = (sumProb - 1) * 100;\n  const isArb = sumProb < 1;\n  const stake = Math.max(0, Number(totalStakeUsd) || 0);\n  const guaranteedPayout = stake / sumProb;\n  const guaranteedProfit = guaranteedPayout - stake;\n  const guaranteedRoiPct = stake > 0 ? (guaranteedProfit / stake) * 100 : (1 / sumProb - 1) * 100;\n\n  const allocations = valid.map((o) => {\n    const allocStake = (o.price / sumProb) * stake;\n    const shares = allocStake / o.price;\n    return {\n      label: o.label,\n      price: o.price,\n      impliedPct: o.price * 100,\n      stakeUsd: allocStake,\n      shares\n    };\n  });\n\n  return {\n    sumProbPct: sumProb * 100,\n    overroundPct,\n    isArb,\n    guaranteedPayout,\n    guaranteedProfit,\n    guaranteedRoiPct,\n    allocations\n  };\n}\n\n// --- 5. Local Dev Utils (JWT, JSON, Base64/Hex, Timestamp) ---\nfunction base64EncodeUtf8(str) {\n  const bytes = new TextEncoder().encode(String(str ?? \"\"));\n  let bin = \"\";\n  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);\n  return btoa(bin);\n}\n\nfunction base64DecodeUtf8(b64) {\n  const cleaned = String(b64 ?? \"\").trim().replace(/-/g, \"+\").replace(/_/g, \"/\");\n  const pad = cleaned.length % 4 === 0 ? \"\" : \"=\".repeat(4 - (cleaned.length % 4));\n  const bin = atob(cleaned + pad);\n  const bytes = new Uint8Array(bin.length);\n  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);\n  return new TextDecoder().decode(bytes);\n}\n\nfunction hexEncodeUtf8(str) {\n  const bytes = new TextEncoder().encode(String(str ?? \"\"));\n  let out = \"\";\n  for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, \"0\");\n  return out;\n}\n\nfunction hexDecodeUtf8(hex) {\n  const clean = String(hex ?? \"\").trim().replace(/^0x/i, \"\").replace(/\\s+/g, \"\");\n  if (clean.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(clean)) {\n    throw new Error(\"Invalid hex string.\");\n  }\n  const bytes = new Uint8Array(clean.length / 2);\n  for (let i = 0; i < clean.length; i += 2) {\n    bytes[i / 2] = parseInt(clean.slice(i, i + 2), 16);\n  }\n  return new TextDecoder().decode(bytes);\n}\n\nfunction decodeJwtLocal(token, nowSec = Math.floor(Date.now() / 1000)) {\n  const parts = String(token || \"\").trim().split(\".\");\n  if (parts.length < 2 || parts.length > 3) {\n    throw new Error(\"JWT must contain 2 or 3 dot-separated segments (header.payload.signature).\");\n  }\n  const header = JSON.parse(base64DecodeUtf8(parts[0]));\n  const payload = JSON.parse(base64DecodeUtf8(parts[1]));\n  const signature = parts[2] || \"\";\n  const claims = {};\n  if (typeof payload.iat === \"number\") claims.iatIso = new Date(payload.iat * 1000).toISOString();\n  if (typeof payload.nbf === \"number\") claims.nbfIso = new Date(payload.nbf * 1000).toISOString();\n  if (typeof payload.exp === \"number\") {\n    claims.expIso = new Date(payload.exp * 1000).toISOString();\n    claims.expired = payload.exp <= nowSec;\n    claims.deltaSec = payload.exp - nowSec;\n  }\n  return { header, payload, signature, claims };\n}\n\nfunction sortJsonKeys(val) {\n  if (Array.isArray(val)) return val.map(sortJsonKeys);\n  if (val && typeof val === \"object\") {\n    const out = {};\n    for (const k of Object.keys(val).sort()) out[k] = sortJsonKeys(val[k]);\n    return out;\n  }\n  return val;\n}\n\nfunction formatJsonLocal(raw, mode = \"pretty\") {\n  const parsed = JSON.parse(String(raw ?? \"\"));\n  const target = mode === \"sort\" ? sortJsonKeys(parsed) : parsed;\n  const output = mode === \"minify\" ? JSON.stringify(target) : JSON.stringify(target, null, 2);\n  const bytes = new TextEncoder().encode(output).length;\n  return { output, bytes, valid: true };\n}\n\nfunction convertTimestamp(rawInput) {\n  const s = String(rawInput ?? \"\").trim();\n  if (!s) throw new Error(\"Enter a Unix timestamp or ISO-8601 date string.\");\n  let ms;\n  if (/^-?\\d+$/.test(s)) {\n    const n = Number(s);\n    ms = Math.abs(n) >= 1e12 ? n : n * 1000;\n  } else {\n    ms = Date.parse(s);\n  }\n  if (!Number.isFinite(ms)) throw new Error(\"Unrecognized timestamp or date format.\");\n  const d = new Date(ms);\n  return {\n    unixSeconds: Math.floor(ms / 1000),\n    unixMillis: ms,\n    isoUtc: d.toISOString(),\n    rfc2822: d.toUTCString()\n  };\n}\n\n// --- 6. Cron Expression Explainer + Next 10 UTC Run Times & Regex Tester ---\nconst MONTH_ALIAS = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 };\nconst DOW_ALIAS = { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };\nconst DOW_NAMES = [\"Sun\", \"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\"];\nconst MONTH_NAMES = [\"\", \"Jan\", \"Feb\", \"Mar\", \"Apr\", \"May\", \"Jun\", \"Jul\", \"Aug\", \"Sep\", \"Oct\", \"Nov\", \"Dec\"];\n\nfunction parseCronField(raw, min, max, aliases = null, isDow = false) {\n  const set = new Set();\n  const upper = String(raw || \"\").trim().toUpperCase();\n  if (!upper) throw new Error(\"Empty cron field.\");\n\n  const resolveVal = (tok) => {\n    if (aliases && Object.prototype.hasOwnProperty.call(aliases, tok)) return aliases[tok];\n    if (!/^\\d+$/.test(tok)) throw new Error(`Invalid cron token \"${tok}\".`);\n    let n = Number(tok);\n    if (isDow && n === 7) n = 0;\n    if (n < min || n > max) throw new Error(`Cron value ${n} out of range [${min}..${max}].`);\n    return n;\n  };\n\n  for (const part of upper.split(\",\")) {\n    const [rangePart, stepPart] = part.split(\"/\");\n    if (part.split(\"/\").length > 2) throw new Error(`Invalid step syntax \"${part}\".`);\n    const step = stepPart !== undefined ? Number(stepPart) : 1;\n    if (!Number.isInteger(step) || step <= 0) throw new Error(`Invalid step \"${stepPart}\".`);\n\n    if (rangePart === \"*\") {\n      for (let v = min; v <= max; v += step) set.add(v);\n    } else if (rangePart.includes(\"-\")) {\n      const [startTok, endTok] = rangePart.split(\"-\");\n      const start = resolveVal(startTok);\n      const end = resolveVal(endTok);\n      if (start > end) throw new Error(`Invalid range \"${rangePart}\".`);\n      for (let v = start; v <= end; v += step) set.add(v);\n    } else {\n      const start = resolveVal(rangePart);\n      if (stepPart !== undefined) {\n        for (let v = start; v <= max; v += step) set.add(v);\n      } else {\n        set.add(start);\n      }\n    }\n  }\n  return { raw, isWildcard: upper === \"*\", values: Array.from(set).sort((a, b) => a - b), set };\n}\n\nfunction describeCron(fields) {\n  const [minF, hourF, domF, monF, dowF] = fields;\n  const parts = [];\n\n  if (minF.raw === \"*\" && hourF.raw === \"*\") {\n    parts.push(\"Every minute\");\n  } else if (minF.raw.startsWith(\"*/\") && hourF.raw === \"*\") {\n    parts.push(`Every ${minF.raw.slice(2)} minutes`);\n  } else if (!minF.isWildcard && hourF.isWildcard) {\n    parts.push(`At minute ${minF.values.join(\", \")} past every hour`);\n  } else if (minF.values.length === 1 && hourF.values.length === 1) {\n    parts.push(`At ${String(hourF.values[0]).padStart(2, \"0\")}:${String(minF.values[0]).padStart(2, \"0\")} UTC`);\n  } else {\n    const mTxt = minF.isWildcard ? \"every minute\" : `minute ${minF.values.join(\", \")}`;\n    const hTxt = hourF.isWildcard ? \"every hour\" : `hour ${hourF.values.join(\", \")}`;\n    parts.push(`At ${mTxt} of ${hTxt} UTC`);\n  }\n\n  if (!domF.isWildcard) parts.push(`on day ${domF.values.join(\", \")} of the month`);\n  if (!monF.isWildcard) parts.push(`in ${monF.values.map((m) => MONTH_NAMES[m]).join(\", \")}`);\n  if (!dowF.isWildcard) parts.push(`on ${dowF.values.map((d) => DOW_NAMES[d]).join(\", \")}`);\n  return parts.join(\" \");\n}\n\nfunction explainAndScheduleCron(expr, fromDate = new Date(), count = 10) {\n  const tokens = String(expr || \"\").trim().split(/\\s+/);\n  if (tokens.length !== 5) {\n    throw new Error(\"Standard 5-field cron required: minute hour day-of-month month day-of-week.\");\n  }\n  const minF = parseCronField(tokens[0], 0, 59);\n  const hourF = parseCronField(tokens[1], 0, 23);\n  const domF = parseCronField(tokens[2], 1, 31);\n  const monF = parseCronField(tokens[3], 1, 12, MONTH_ALIAS);\n  const dowF = parseCronField(tokens[4], 0, 6, DOW_ALIAS, true);\n\n  const runs = [];\n  const start = new Date(fromDate.getTime());\n  start.setUTCSeconds(0, 0);\n  start.setUTCMinutes(start.getUTCMinutes() + 1);\n\n  const cursor = new Date(start.getTime());\n  const maxYear = cursor.getUTCFullYear() + 5;\n  let safety = 0;\n\n  while (runs.length < count && cursor.getUTCFullYear() <= maxYear && safety < 200000) {\n    safety++;\n    const month = cursor.getUTCMonth() + 1;\n    if (!monF.set.has(month)) {\n      cursor.setUTCMonth(cursor.getUTCMonth() + 1, 1);\n      cursor.setUTCHours(0, 0, 0, 0);\n      continue;\n    }\n    const dom = cursor.getUTCDate();\n    const dow = cursor.getUTCDay();\n    const dayMatch = (!domF.isWildcard && !dowF.isWildcard)\n      ? (domF.set.has(dom) || dowF.set.has(dow))\n      : (domF.set.has(dom) && dowF.set.has(dow));\n    if (!dayMatch) {\n      cursor.setUTCDate(cursor.getUTCDate() + 1);\n      cursor.setUTCHours(0, 0, 0, 0);\n      continue;\n    }\n    const hour = cursor.getUTCHours();\n    if (!hourF.set.has(hour)) {\n      cursor.setUTCHours(cursor.getUTCHours() + 1, 0, 0, 0);\n      continue;\n    }\n    const minute = cursor.getUTCMinutes();\n    if (!minF.set.has(minute)) {\n      cursor.setUTCMinutes(cursor.getUTCMinutes() + 1, 0, 0);\n      continue;\n    }\n    runs.push(cursor.toISOString());\n    cursor.setUTCMinutes(cursor.getUTCMinutes() + 1, 0, 0);\n  }\n\n  return {\n    expression: tokens.join(\" \"),\n    summary: describeCron([minF, hourF, domF, monF, dowF]),\n    fields: [\n      { label: \"Minute\", raw: minF.raw, count: minF.values.length },\n      { label: \"Hour\", raw: hourF.raw, count: hourF.values.length },\n      { label: \"Day (Month)\", raw: domF.raw, count: domF.values.length },\n      { label: \"Month\", raw: monF.raw, count: monF.values.length },\n      { label: \"Day (Week)\", raw: dowF.raw, count: dowF.values.length }\n    ],\n    nextRuns: runs\n  };\n}\n\nfunction testRegexLocal(pattern, flags = \"g\", text = \"\", replacement = null) {\n  if (!pattern) return { valid: true, matches: [], replaced: text };\n  const cleanFlags = String(flags || \"\").replace(/[^gimsuy]/g, \"\");\n  const re = new RegExp(pattern, cleanFlags);\n  const matches = [];\n  const str = String(text ?? \"\");\n\n  if (cleanFlags.includes(\"g\")) {\n    let m;\n    let guard = 0;\n    while ((m = re.exec(str)) !== null && guard < 200) {\n      guard++;\n      matches.push({\n        match: m[0],\n        index: m.index,\n        groups: m.slice(1)\n      });\n      if (m[0] === \"\") re.lastIndex++;\n    }\n  } else {\n    const m = re.exec(str);\n    if (m) {\n      matches.push({\n        match: m[0],\n        index: m.index,\n        groups: m.slice(1)\n      });\n    }\n  }\n  const replaced = replacement !== null ? str.replace(new RegExp(pattern, cleanFlags), String(replacement)) : null;\n  return { valid: true, matches, replaced };\n}\n\nconst $ = (sel, root = document) => root.querySelector(sel);\nconst $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));\n\nfunction readBootData() {\n  const el = document.getElementById(\"mt-data\");\n  if (!el) return {};\n  try {\n    return JSON.parse(el.textContent || \"{}\");\n  } catch {\n    return {};\n  }\n}\n\nfunction esc(str) {\n  return String(str ?? \"\")\n    .replace(/&/g, \"&amp;\")\n    .replace(/</g, \"&lt;\")\n    .replace(/>/g, \"&gt;\")\n    .replace(/\"/g, \"&quot;\");\n}\n\nfunction fmtUsd(n) {\n  if (!Number.isFinite(n)) return \"$0.00\";\n  const abs = Math.abs(n);\n  const sign = n < 0 ? \"-\" : \"\";\n  if (abs === 0) return \"$0.00\";\n  if (abs < 0.01) return sign + \"$\" + abs.toFixed(6);\n  if (abs < 1) return sign + \"$\" + abs.toFixed(4);\n  return sign + \"$\" + abs.toLocaleString(\"en-US\", { minimumFractionDigits: 2, maximumFractionDigits: 2 });\n}\n\nfunction fmtNum(n, maxFrac = 6) {\n  if (!Number.isFinite(n)) return \"0\";\n  return n.toLocaleString(\"en-US\", { maximumFractionDigits: maxFrac });\n}\n\nasync function copyText(text, btn) {\n  try {\n    await navigator.clipboard.writeText(text);\n    if (btn) {\n      const prev = btn.textContent;\n      btn.textContent = \"Copied\";\n      setTimeout(() => { btn.textContent = prev; }, 1400);\n    }\n  } catch {\n    if (btn) {\n      btn.textContent = \"Copy failed\";\n      setTimeout(() => { btn.textContent = \"Copy\"; }, 1400);\n    }\n  }\n}\n\n// --- Tabs helper ---\nfunction initTabs(root = document) {\n  const bars = $$(\"[data-tab-group]\", root);\n  bars.forEach((bar) => {\n    const group = bar.getAttribute(\"data-tab-group\");\n    const btns = $$(\".tab-btn\", bar);\n    btns.forEach((btn) => {\n      btn.addEventListener(\"click\", () => {\n        const target = btn.getAttribute(\"data-tab\");\n        btns.forEach((b) => {\n          const active = b === btn;\n          b.classList.toggle(\"active\", active);\n          b.setAttribute(\"aria-selected\", active ? \"true\" : \"false\");\n        });\n        $$(`[data-tab-panel=\"${group}\"]`).forEach((p) => {\n          p.classList.toggle(\"active\", p.getAttribute(\"data-panel\") === target);\n        });\n      });\n    });\n  });\n}\n\n// --- Swap Widget (Home, /swap, /swap/:slug, /tma) ---\nfunction initSwapWidgets(boot) {\n  const widgets = $$(\"[data-swap-widget]\");\n  if (!widgets.length) return;\n\n  function decimalToBaseUnits(amountStr, decimals) {\n    const clean = String(amountStr || \"\").trim();\n    if (!/^\\d+(\\.\\d+)?$/.test(clean)) return null;\n    const parts = clean.split(\".\");\n    const whole = parts[0] || \"0\";\n    const fracRaw = parts[1] || \"\";\n    const frac = fracRaw.slice(0, decimals).padEnd(decimals, \"0\");\n    const combined = `${whole}${frac}`.replace(/^0+/, \"\");\n    return combined || null;\n  }\n\n  function parseRelayAssetVal(val, sel) {\n    const [chainStr, addr] = String(val || \"\").split(\":\");\n    const opt = sel?.selectedOptions?.[0];\n    return {\n      chainId: Number(chainStr),\n      address: addr || \"\",\n      decimals: Number(opt?.getAttribute(\"data-decimals\") || 18),\n      symbol: opt?.getAttribute(\"data-symbol\") || \"TOKEN\"\n    };\n  }\n\n  widgets.forEach((widget) => {\n    const modeBtns = $$(\"[data-swap-mode-btn]\", widget);\n    const panes = $$(\"[data-swap-pane]\", widget);\n    const badgeEl = $(\"[data-swap-badge]\", widget);\n\n    const fromSel = $(\"[data-swap-from]\", widget);\n    const toSel = $(\"[data-swap-to]\", widget);\n    const amtInput = $(\"[data-swap-amount]\", widget);\n    const flipBtn = $(\"[data-swap-flip]\", widget);\n    const refreshBtn = $(\"[data-swap-refresh]\", widget);\n    const loadCoinsBtn = $(\"[data-load-coins]\", widget);\n    const rateEl = $(\"[data-swap-rate]\", widget);\n    const estEl = $(\"[data-swap-est]\", widget);\n    const minEl = $(\"[data-swap-min]\", widget);\n    const maxEl = $(\"[data-swap-max]\", widget);\n    const statusEl = $(\"[data-swap-status]\", widget);\n    const metaEl = $(\"[data-swap-meta]\", widget);\n    const shiftForm = $(\"[data-shift-form]\", widget);\n    const shiftResult = $(\"[data-shift-result]\", widget);\n\n    const relayFromSel = $(\"[data-relay-from]\", widget);\n    const relayToSel = $(\"[data-relay-to]\", widget);\n    const relayAmtInput = $(\"[data-relay-amount]\", widget);\n    const relayUserInput = $(\"[data-relay-user]\", widget);\n    const relayFlipBtn = $(\"[data-relay-flip]\", widget);\n    const relayRefreshBtn = $(\"[data-relay-refresh]\", widget);\n    const relayOutEl = $(\"[data-relay-out]\", widget);\n    const relayRateEl = $(\"[data-relay-rate]\", widget);\n    const relayTimeEl = $(\"[data-relay-time]\", widget);\n    const relayFeeEl = $(\"[data-relay-fee]\", widget);\n    const relayStatusEl = $(\"[data-relay-status]\", widget);\n    const relayMetaEl = $(\"[data-relay-meta]\", widget);\n\n    let currentQuote = null;\n    let relayLoadedOnce = false;\n\n    function setSwapMode(mode) {\n      modeBtns.forEach((btn) => {\n        const active = btn.getAttribute(\"data-swap-mode-btn\") === mode;\n        btn.classList.toggle(\"active\", active);\n        btn.setAttribute(\"aria-selected\", active ? \"true\" : \"false\");\n      });\n      panes.forEach((pane) => {\n        const active = pane.getAttribute(\"data-swap-pane\") === mode;\n        pane.hidden = !active;\n      });\n      if (badgeEl) {\n        badgeEl.textContent = mode === \"relay\" ? \"Relay 59-Chain (0.25%)\" : \"SideShift v2 (197-Coin)\";\n      }\n      if (mode === \"relay\" && !relayLoadedOnce) {\n        relayLoadedOnce = true;\n        fetchRelay();\n      }\n    }\n\n    modeBtns.forEach((btn) => {\n      btn.addEventListener(\"click\", () => setSwapMode(btn.getAttribute(\"data-swap-mode-btn\")));\n    });\n\n    async function fetchRelay() {\n      if (!relayFromSel || !relayToSel) return;\n      const orig = parseRelayAssetVal(relayFromSel.value, relayFromSel);\n      const dest = parseRelayAssetVal(relayToSel.value, relayToSel);\n      const baseAmt = decimalToBaseUnits(relayAmtInput?.value || \"0.1\", orig.decimals);\n      if (!baseAmt) {\n        if (relayStatusEl) {\n          relayStatusEl.className = \"status-banner amber\";\n          relayStatusEl.textContent = \"Enter a positive numeric amount to request a Relay 59-chain quote.\";\n        }\n        return;\n      }\n      if (relayStatusEl) {\n        relayStatusEl.className = \"status-banner\";\n        relayStatusEl.textContent = `Quoting Relay bridge ${orig.symbol} (chain ${orig.chainId}) → ${dest.symbol} (chain ${dest.chainId})...`;\n      }\n      try {\n        const payload = {\n          originChainId: orig.chainId,\n          destinationChainId: dest.chainId,\n          originCurrency: orig.address,\n          destinationCurrency: dest.address,\n          amount: baseAmt,\n          tradeType: \"EXACT_INPUT\"\n        };\n        const userAddr = String(relayUserInput?.value || \"\").trim();\n        if (userAddr) payload.user = userAddr;\n        const res = await fetch(\"/api/relay-quote\", {\n          method: \"POST\",\n          headers: { \"Content-Type\": \"application/json\" },\n          body: JSON.stringify(payload)\n        });\n        const data = await res.json();\n        if (!res.ok || !data.ok) {\n          if (relayOutEl) relayOutEl.textContent = \"Unavailable\";\n          if (relayRateEl) relayRateEl.textContent = \"—\";\n          if (relayTimeEl) relayTimeEl.textContent = \"—\";\n          if (relayFeeEl) relayFeeEl.textContent = \"—\";\n          if (relayStatusEl) {\n            relayStatusEl.className = \"status-banner bad\";\n            relayStatusEl.textContent = `${data.code || \"RELAY_ERROR\"}: ${data.message || \"Relay quote unavailable.\"}`;\n          }\n          return;\n        }\n        const q = data.quote || {};\n        if (relayOutEl) {\n          relayOutEl.textContent = `${fmtNum(Number(q.amountOutFormatted || 0), 6)} ${q.destinationSymbol || dest.symbol}`;\n          relayOutEl.classList.remove(\"quote-flash\");\n          void relayOutEl.offsetWidth;\n          relayOutEl.classList.add(\"quote-flash\");\n        }\n        if (relayRateEl) {\n          const rateStr = q.rate ? fmtNum(Number(q.rate), 6) : \"—\";\n          const impStr = q.totalImpactPercent ? ` (${q.totalImpactPercent}%)` : \"\";\n          relayRateEl.textContent = `${rateStr}${impStr}`;\n        }\n        if (relayTimeEl) {\n          relayTimeEl.textContent = q.timeEstimateSeconds != null ? `~${q.timeEstimateSeconds}s` : \"Instant\";\n        }\n        if (relayFeeEl) {\n          relayFeeEl.textContent = q.appFeeUsd ? `$${fmtNum(Number(q.appFeeUsd), 4)}` : `${data.feeBps || 25} bps`;\n        }\n        if (relayStatusEl) {\n          relayStatusEl.className = \"status-banner good\";\n          const usdText = q.amountOutUsd ? ` (~$${fmtNum(Number(q.amountOutUsd), 2)})` : \"\";\n          const stepsCount = Array.isArray(data.steps) ? data.steps.length : 0;\n          relayStatusEl.textContent = `Live Relay quote ready${usdText} · ${stepsCount} executable EVM step(s) · Zero geo-block.`;\n        }\n        if (relayMetaEl) {\n          relayMetaEl.textContent = `Source: Relay.link (25 bps app fee · Gas $${q.gasFeeUsd || \"0\"} · Relayer $${q.relayerFeeUsd || \"0\"}) · ${new Date(data.fetchedAt).toUTCString()}`;\n        }\n      } catch (err) {\n        if (relayStatusEl) {\n          relayStatusEl.className = \"status-banner bad\";\n          relayStatusEl.textContent = `Network error fetching Relay quote: ${err?.message || \"request failed\"}`;\n        }\n      }\n    }\n\n    if (relayFromSel) relayFromSel.addEventListener(\"change\", fetchRelay);\n    if (relayToSel) relayToSel.addEventListener(\"change\", fetchRelay);\n    if (relayRefreshBtn) relayRefreshBtn.addEventListener(\"click\", fetchRelay);\n    if (relayFlipBtn) {\n      relayFlipBtn.addEventListener(\"click\", () => {\n        if (!relayFromSel || !relayToSel) return;\n        const prev = relayFromSel.value;\n        relayFromSel.value = relayToSel.value;\n        relayToSel.value = prev;\n        fetchRelay();\n      });\n    }\n\n    function renderEstimate() {\n      if (!currentQuote) {\n        if (estEl) estEl.textContent = \"—\";\n        return;\n      }\n      const amt = Number(amtInput?.value || 0);\n      const rate = Number(currentQuote.rate);\n      if (Number.isFinite(amt) && amt > 0 && Number.isFinite(rate)) {\n        const est = amt * rate;\n        if (estEl) estEl.textContent = `${fmtNum(est, 6)} ${currentQuote.settleCoin}`;\n        const minV = Number(currentQuote.min);\n        const maxV = Number(currentQuote.max);\n        if (statusEl) {\n          if (amt < minV) {\n            statusEl.className = \"status-banner amber\";\n            statusEl.textContent = `Amount is below minimum deposit (${currentQuote.min} ${currentQuote.depositCoin}).`;\n          } else if (amt > maxV) {\n            statusEl.className = \"status-banner amber\";\n            statusEl.textContent = `Amount exceeds single-shift maximum (${currentQuote.max} ${currentQuote.depositCoin}).`;\n          } else {\n            statusEl.className = \"status-banner good\";\n            statusEl.textContent = `Live SideShift v2 quote: ${currentQuote.depositCoin} (${currentQuote.depositNetwork}) → ${currentQuote.settleCoin} (${currentQuote.settleNetwork}). Non-custodial, zero KYC.`;\n          }\n        }\n      } else if (estEl) {\n        estEl.textContent = \"—\";\n      }\n    }\n\n    async function fetchQuote() {\n      const from = fromSel?.value;\n      const to = toSel?.value;\n      if (!from || !to) return;\n      if (statusEl) {\n        statusEl.className = \"status-banner\";\n        statusEl.textContent = `Fetching live SideShift v2 rate for ${from} → ${to}...`;\n      }\n      try {\n        const res = await fetch(`/api/pair?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);\n        const data = await res.json();\n        if (!res.ok || !data.ok) {\n          currentQuote = null;\n          if (rateEl) rateEl.textContent = \"Unavailable\";\n          if (minEl) minEl.textContent = \"—\";\n          if (maxEl) maxEl.textContent = \"—\";\n          if (estEl) estEl.textContent = \"—\";\n          if (statusEl) {\n            statusEl.className = \"status-banner bad\";\n            statusEl.textContent = `${data.code || \"ERROR\"}: ${data.message || \"Pair currently unavailable upstream on SideShift v2.\"}`;\n          }\n          return;\n        }\n        currentQuote = data.quote;\n        if (rateEl) {\n          rateEl.textContent = `1 ${currentQuote.depositCoin} = ${fmtNum(Number(currentQuote.rate), 6)} ${currentQuote.settleCoin}`;\n          rateEl.classList.remove(\"quote-flash\");\n          void rateEl.offsetWidth;\n          rateEl.classList.add(\"quote-flash\");\n        }\n        if (minEl) minEl.textContent = `${currentQuote.min} ${currentQuote.depositCoin}`;\n        if (maxEl) maxEl.textContent = `${currentQuote.max} ${currentQuote.depositCoin}`;\n        if (metaEl) {\n          const cacheTag = data.cached ? \"cached 30s\" : \"fresh\";\n          metaEl.textContent = `Source: SideShift v2 (${cacheTag}) · ${new Date(data.fetchedAt).toUTCString()}`;\n        }\n        renderEstimate();\n      } catch (err) {\n        currentQuote = null;\n        if (statusEl) {\n          statusEl.className = \"status-banner bad\";\n          statusEl.textContent = `Network error fetching quote: ${err?.message || \"request failed\"}`;\n        }\n      }\n    }\n\n    if (fromSel) fromSel.addEventListener(\"change\", fetchQuote);\n    if (toSel) toSel.addEventListener(\"change\", fetchQuote);\n    if (amtInput) amtInput.addEventListener(\"input\", renderEstimate);\n    if (refreshBtn) refreshBtn.addEventListener(\"click\", fetchQuote);\n    if (flipBtn) {\n      flipBtn.addEventListener(\"click\", () => {\n        if (!fromSel || !toSel) return;\n        const prevFrom = fromSel.value;\n        fromSel.value = toSel.value;\n        toSel.value = prevFrom;\n        fetchQuote();\n      });\n    }\n\n    if (loadCoinsBtn) {\n      loadCoinsBtn.addEventListener(\"click\", async () => {\n        loadCoinsBtn.disabled = true;\n        loadCoinsBtn.textContent = \"Loading 197 coins...\";\n        try {\n          const res = await fetch(\"/api/coins\");\n          const data = await res.json();\n          if (!res.ok || !data.ok) throw new Error(data.message || \"Failed to load coins\");\n          const opts = [];\n          data.coins.forEach((c) => {\n            c.networks.forEach((net) => {\n              const val = `${c.coin.toLowerCase()}-${net.toLowerCase()}`;\n              opts.push({ val, label: `${c.coin} (${net}) — ${c.name}` });\n            });\n          });\n          opts.sort((a, b) => a.label.localeCompare(b.label));\n          const curFrom = fromSel.value;\n          const curTo = toSel.value;\n          const html = opts.map((o) => `<option value=\"${esc(o.val)}\">${esc(o.label)}</option>`).join(\"\");\n          fromSel.innerHTML = html;\n          toSel.innerHTML = html;\n          fromSel.value = curFrom;\n          toSel.value = curTo;\n          loadCoinsBtn.textContent = `${data.totalCoins} coins loaded`;\n        } catch (err) {\n          loadCoinsBtn.disabled = false;\n          loadCoinsBtn.textContent = \"Retry loading coins\";\n          if (statusEl) {\n            statusEl.className = \"status-banner bad\";\n            statusEl.textContent = err.message;\n          }\n        }\n      });\n    }\n\n    if (shiftForm) {\n      shiftForm.addEventListener(\"submit\", async (e) => {\n        e.preventDefault();\n        if (!currentQuote) {\n          if (shiftResult) {\n            shiftResult.className = \"status-banner bad\";\n            shiftResult.textContent = \"Load a live pair quote before creating a shift.\";\n          }\n          return;\n        }\n        const fd = new FormData(shiftForm);\n        const payload = {\n          depositCoin: currentQuote.depositCoin,\n          depositNetwork: currentQuote.depositNetwork,\n          settleCoin: currentQuote.settleCoin,\n          settleNetwork: currentQuote.settleNetwork,\n          settleAddress: String(fd.get(\"settleAddress\") || \"\").trim(),\n          refundAddress: String(fd.get(\"refundAddress\") || \"\").trim(),\n          type: String(fd.get(\"shiftType\") || \"variable\"),\n          depositAmount: amtInput?.value || \"\"\n        };\n        if (shiftResult) {\n          shiftResult.className = \"status-banner\";\n          shiftResult.textContent = \"Requesting non-custodial SideShift v2 order...\";\n        }\n        try {\n          const res = await fetch(\"/api/shift\", {\n            method: \"POST\",\n            headers: { \"Content-Type\": \"application/json\" },\n            body: JSON.stringify(payload)\n          });\n          const data = await res.json();\n          if (!res.ok || !data.ok) {\n            if (shiftResult) {\n              shiftResult.className = \"status-banner amber\";\n              shiftResult.textContent = `${data.code || \"SHIFT_ERROR\"} (${res.status}): ${data.message || \"Shift creation unavailable.\"}`;\n            }\n            return;\n          }\n          if (shiftResult) {\n            shiftResult.className = \"status-banner good\";\n            shiftResult.innerHTML = `<strong>Shift Created (${esc(data.shift.id)})</strong><br>Deposit Address: <span class=\"mono\">${esc(data.shift.depositAddress)}</span><br>Expires: ${esc(data.shift.expiresAt || \"See SideShift status\")}`;\n          }\n        } catch (err) {\n          if (shiftResult) {\n            shiftResult.className = \"status-banner bad\";\n            shiftResult.textContent = `Request failed: ${err?.message || \"network error\"}`;\n          }\n        }\n      });\n    }\n\n    fetchQuote();\n  });\n}\n\n// --- LLM Cost Calculator (/llm-cost and /tma) ---\nfunction initLlmCalculator(boot) {\n  const root = $(\"[data-tool='llm-cost']\");\n  if (!root) return;\n  const models = boot.llmModels || [];\n  const promptBox = $(\"#llm-prompt\", root);\n  const promptStats = $(\"#llm-prompt-stats\", root);\n  const applyPromptBtn = $(\"#llm-apply-prompt\", root);\n  const inEl = $(\"#llm-in\", root);\n  const outEl = $(\"#llm-out\", root);\n  const reqEl = $(\"#llm-req\", root);\n  const cacheEl = $(\"#llm-cache\", root);\n  const cacheValEl = $(\"#llm-cache-val\", root);\n  const batchEl = $(\"#llm-batch\", root);\n  const providerEl = $(\"#llm-provider\", root);\n  const focusModelEl = $(\"#llm-focus\", root);\n  const shareBtn = $(\"#llm-share\", root);\n  const tbody = $(\"#llm-tbody\", root);\n  const kpiPerReq = $(\"#llm-kpi-req\", root);\n  const kpiMonthly = $(\"#llm-kpi-month\", root);\n  const kpiAnnual = $(\"#llm-kpi-year\", root);\n  const kpiSavings = $(\"#llm-kpi-save\", root);\n\n  // Hydrate from URL query params when on /llm-cost\n  if (location.pathname === \"/llm-cost\") {\n    const qp = new URLSearchParams(location.search);\n    if (qp.has(\"in\") && inEl) inEl.value = qp.get(\"in\");\n    if (qp.has(\"out\") && outEl) outEl.value = qp.get(\"out\");\n    if (qp.has(\"req\") && reqEl) reqEl.value = qp.get(\"req\");\n    if (qp.has(\"cache\") && cacheEl) cacheEl.value = qp.get(\"cache\");\n    if (qp.has(\"batch\") && batchEl) batchEl.checked = qp.get(\"batch\") === \"1\";\n    if (qp.has(\"model\") && focusModelEl) focusModelEl.value = qp.get(\"model\");\n  }\n\n  function updatePromptEstimate() {\n    if (!promptBox || !promptStats) return;\n    const est = estimateTokens(promptBox.value);\n    promptStats.textContent = `${est.tokens.toLocaleString()} est. tokens · ${est.words.toLocaleString()} words · ${est.chars.toLocaleString()} chars`;\n    return est;\n  }\n\n  if (promptBox) {\n    promptBox.addEventListener(\"input\", updatePromptEstimate);\n    updatePromptEstimate();\n  }\n  if (applyPromptBtn && promptBox && inEl) {\n    applyPromptBtn.addEventListener(\"click\", () => {\n      const est = updatePromptEstimate();\n      if (est && est.tokens > 0) {\n        inEl.value = String(est.tokens);\n        render();\n      }\n    });\n  }\n\n  function render() {\n    const inputTokens = Number(inEl?.value || 0);\n    const outputTokens = Number(outEl?.value || 0);\n    const requestsPerDay = Number(reqEl?.value || 0);\n    const cacheHitPct = Number(cacheEl?.value || 0);\n    const batchMode = Boolean(batchEl?.checked);\n    const providerFilter = providerEl?.value || \"all\";\n    const focusId = focusModelEl?.value || \"claude-sonnet-4\";\n\n    if (cacheValEl) cacheValEl.textContent = `${cacheHitPct}%`;\n\n    const rows = calculateLlmCosts({\n      inputTokens,\n      outputTokens,\n      requestsPerDay,\n      cacheHitPct,\n      batchMode,\n      models\n    });\n\n    const selected = rows.find((r) => r.id === focusId) || rows[0];\n    if (selected) {\n      if (kpiPerReq) kpiPerReq.textContent = fmtUsd(selected.perRequest);\n      if (kpiMonthly) kpiMonthly.textContent = fmtUsd(selected.monthly);\n      if (kpiAnnual) kpiAnnual.textContent = fmtUsd(selected.annual);\n      if (kpiSavings) kpiSavings.textContent = selected.savingsPct > 0.05 ? `-${selected.savingsPct.toFixed(1)}%` : \"0.0%\";\n    }\n\n    const visible = providerFilter === \"all\" ? rows : rows.filter((r) => r.provider === providerFilter);\n    if (tbody) {\n      tbody.innerHTML = visible\n        .map((r) => {\n          const hl = r.id === focusId ? ' class=\"highlight-row\"' : \"\";\n          return `<tr${hl}>\n            <td><strong>${esc(r.name)}</strong><div class=\"field-hint\">${esc(r.provider)} · ${esc(r.context)}</div></td>\n            <td class=\"num\">$${r.inputPer1M.toFixed(2)} / $${r.cachedPer1M.toFixed(3)} / $${r.outputPer1M.toFixed(2)}</td>\n            <td class=\"num\">${fmtUsd(r.perRequest)}</td>\n            <td class=\"num\">${fmtUsd(r.daily)}</td>\n            <td class=\"num\"><strong>${fmtUsd(r.monthly)}</strong></td>\n            <td class=\"num\">${fmtUsd(r.annual)}</td>\n          </tr>`;\n        })\n        .join(\"\");\n    }\n\n    if (location.pathname === \"/llm-cost\") {\n      const params = new URLSearchParams({\n        in: String(inputTokens),\n        out: String(outputTokens),\n        req: String(requestsPerDay),\n        cache: String(cacheHitPct),\n        batch: batchMode ? \"1\" : \"0\",\n        model: focusId\n      });\n      history.replaceState(null, \"\", `/llm-cost?${params.toString()}`);\n    }\n  }\n\n  [inEl, outEl, reqEl, cacheEl, batchEl, providerEl, focusModelEl].forEach((el) => {\n    if (el) el.addEventListener(\"input\", render);\n    if (el) el.addEventListener(\"change\", render);\n  });\n\n  if (shareBtn) {\n    shareBtn.addEventListener(\"click\", () => copyText(location.href, shareBtn));\n  }\n\n  render();\n}\n\n// --- EVM Decoder (/evm-decoder) ---\nfunction initEvmDecoder(boot) {\n  const root = $(\"[data-tool='evm-decoder']\");\n  if (!root) return;\n  const selectors = boot.evmSelectors || {};\n  const chains = boot.evmChains || [];\n\n  // 1. Unit converter\n  const weiEl = $(\"#evm-wei\", root);\n  const gweiEl = $(\"#evm-gwei\", root);\n  const ethEl = $(\"#evm-eth\", root);\n  const unitErr = $(\"#evm-unit-err\", root);\n\n  function syncUnits(sourceUnit, rawVal) {\n    if (!unitErr) return;\n    try {\n      const res = convertEvmUnits(rawVal, sourceUnit);\n      if (sourceUnit !== \"wei\" && weiEl) weiEl.value = res.wei;\n      if (sourceUnit !== \"gwei\" && gweiEl) gweiEl.value = res.gwei;\n      if (sourceUnit !== \"eth\" && ethEl) ethEl.value = res.eth;\n      unitErr.textContent = \"Exact BigInt precision (1 ETH = 10⁹ Gwei = 10¹⁸ Wei).\";\n      unitErr.className = \"field-hint\";\n    } catch (err) {\n      unitErr.textContent = err.message;\n      unitErr.className = \"status-banner bad\";\n    }\n  }\n\n  if (weiEl) weiEl.addEventListener(\"input\", () => syncUnits(\"wei\", weiEl.value));\n  if (gweiEl) gweiEl.addEventListener(\"input\", () => syncUnits(\"gwei\", gweiEl.value));\n  if (ethEl) ethEl.addEventListener(\"input\", () => syncUnits(\"eth\", ethEl.value));\n\n  // 2. Keccak-256 & 4-Byte Selector\n  const sigInput = $(\"#evm-sig\", root);\n  const selOut = $(\"#evm-selector-out\", root);\n  const hashOut = $(\"#evm-keccak-out\", root);\n  const copySelBtn = $(\"#evm-copy-sel\", root);\n\n  function updateKeccak() {\n    if (!sigInput) return;\n    const res = computeSelector(sigInput.value);\n    if (selOut) selOut.textContent = res.selector || \"—\";\n    if (hashOut) hashOut.textContent = res.hash || \"—\";\n  }\n  if (sigInput) {\n    sigInput.addEventListener(\"input\", updateKeccak);\n    updateKeccak();\n  }\n  if (copySelBtn && selOut) {\n    copySelBtn.addEventListener(\"click\", () => copyText(selOut.textContent, copySelBtn));\n  }\n  $$(\"[data-sig-preset]\", root).forEach((chip) => {\n    chip.addEventListener(\"click\", () => {\n      if (sigInput) {\n        sigInput.value = chip.getAttribute(\"data-sig-preset\");\n        updateKeccak();\n      }\n    });\n  });\n\n  // 3. Calldata & Gas Analyzer\n  const cdInput = $(\"#evm-calldata\", root);\n  const chainSel = $(\"#evm-chain\", root);\n  const gweiGasEl = $(\"#evm-gas-gwei\", root);\n  const nativeUsdEl = $(\"#evm-native-usd\", root);\n  const extraGasEl = $(\"#evm-extra-gas\", root);\n  const cdStatus = $(\"#evm-cd-status\", root);\n  const cdStats = $(\"#evm-cd-stats\", root);\n  const cdWordsBody = $(\"#evm-cd-words\", root);\n\n  function applyChainPreset() {\n    const ch = chains.find((c) => c.id === chainSel?.value) || chains[0];\n    if (!ch) return;\n    if (gweiGasEl) gweiGasEl.value = String(ch.defaultGwei);\n    if (nativeUsdEl) nativeUsdEl.value = String(ch.defaultNativeUsd);\n    renderCalldata();\n  }\n\n  function renderCalldata() {\n    if (!cdInput) return;\n    const ch = chains.find((c) => c.id === chainSel?.value) || { symbol: \"ETH\", name: \"Ethereum\" };\n    try {\n      const info = analyzeCalldata(cdInput.value, {\n        gasPriceGwei: gweiGasEl?.value,\n        nativeUsd: nativeUsdEl?.value,\n        extraGas: extraGasEl?.value,\n        selectorRegistry: selectors\n      });\n      if (cdStatus) {\n        cdStatus.className = info.matchedSignature ? \"status-banner good\" : \"status-banner\";\n        cdStatus.innerHTML = info.selector\n          ? `Selector <span class=\"mono\">${esc(info.selector)}</span> — ${info.matchedSignature ? `<strong>${esc(info.matchedSignature)}</strong>` : \"Unknown in local 36-selector table (raw words decoded below).\"}`\n          : \"Empty calldata (standard native transfer: 21,000 intrinsic gas).\";\n      }\n      if (cdStats) {\n        cdStats.innerHTML = `\n          <div class=\"stat-cell\"><div class=\"stat-label\">Calldata Size</div><div class=\"stat-val\">${info.byteLength} B (${info.zeroBytes}z / ${info.nonZeroBytes}nz)</div></div>\n          <div class=\"stat-cell\"><div class=\"stat-label\">Intrinsic Gas</div><div class=\"stat-val\">${info.intrinsicGas.toLocaleString()}</div></div>\n          <div class=\"stat-cell\"><div class=\"stat-label\">Total Gas</div><div class=\"stat-val\">${info.totalGas.toLocaleString()}</div></div>\n          <div class=\"stat-cell\"><div class=\"stat-label\">Est. Cost (${esc(ch.name)})</div><div class=\"stat-val amber\">${fmtUsd(info.usdCost)}</div><div class=\"field-hint mono\">${info.nativeCost.toFixed(7)} ${esc(ch.symbol)}</div></div>\n        `;\n      }\n      if (cdWordsBody) {\n        if (!info.words.length) {\n          cdWordsBody.innerHTML = `<tr><td colspan=\"3\" class=\"field-hint\">No 32-byte ABI argument words after selector.</td></tr>`;\n        } else {\n          cdWordsBody.innerHTML = info.words\n            .map((w) => `<tr>\n              <td class=\"mono\">[${w.index}]</td>\n              <td class=\"mono\">${esc(w.hex)}</td>\n              <td class=\"mono\">${w.addressGuess ? `address: ${esc(w.addressGuess)}` : `uint256: ${esc(w.uint)}`}</td>\n            </tr>`)\n            .join(\"\");\n        }\n      }\n    } catch (err) {\n      if (cdStatus) {\n        cdStatus.className = \"status-banner bad\";\n        cdStatus.textContent = err.message;\n      }\n    }\n  }\n\n  if (chainSel) chainSel.addEventListener(\"change\", applyChainPreset);\n  [cdInput, gweiGasEl, nativeUsdEl, extraGasEl].forEach((el) => {\n    if (el) el.addEventListener(\"input\", renderCalldata);\n  });\n  renderCalldata();\n}\n\n// --- Polymarket Calculator (/polymarket-calc and /tma) ---\nfunction initPolymarketCalc() {\n  const root = $(\"[data-tool='polymarket-calc']\");\n  if (!root) return;\n\n  const priceEl = $(\"#pm-price\", root);\n  const probEl = $(\"#pm-prob\", root);\n  const stakeEl = $(\"#pm-stake\", root);\n  const bankEl = $(\"#pm-bankroll\", root);\n  const feeEl = $(\"#pm-fee\", root);\n  const outStrip = $(\"#pm-out-strip\", root);\n  const evBanner = $(\"#pm-ev-banner\", root);\n  const shareBtn = $(\"#pm-share\", root);\n\n  if (location.pathname === \"/polymarket-calc\") {\n    const qp = new URLSearchParams(location.search);\n    if (qp.has(\"price\") && priceEl) priceEl.value = qp.get(\"price\");\n    if (qp.has(\"prob\") && probEl) probEl.value = qp.get(\"prob\");\n    if (qp.has(\"stake\") && stakeEl) stakeEl.value = qp.get(\"stake\");\n    if (qp.has(\"bankroll\") && bankEl) bankEl.value = qp.get(\"bankroll\");\n    if (qp.has(\"fee\") && feeEl) feeEl.value = qp.get(\"fee\");\n  }\n\n  function renderSingle() {\n    try {\n      const res = calculatePolymarket({\n        price: priceEl?.value,\n        trueProbPct: probEl?.value,\n        stakeUsd: stakeEl?.value,\n        bankrollUsd: bankEl?.value,\n        feeBps: feeEl?.value\n      });\n      const evCls = res.evUsd >= 0 ? \"good\" : \"bad\";\n      if (outStrip) {\n        outStrip.innerHTML = `\n          <div class=\"stat-cell\"><div class=\"stat-label\">Implied Prob / Odds</div><div class=\"stat-val\">${res.impliedProbPct.toFixed(1)}% · ${res.decimalOdds.toFixed(2)}x</div><div class=\"field-hint mono\">American ${esc(res.americanOdds)}</div></div>\n          <div class=\"stat-cell\"><div class=\"stat-label\">Edge vs Market</div><div class=\"stat-val ${evCls}\">${res.edgePct >= 0 ? \"+\" : \"\"}${res.edgePct.toFixed(2)}%</div><div class=\"field-hint mono\">ROI ${res.roiPct >= 0 ? \"+\" : \"\"}${res.roiPct.toFixed(2)}%</div></div>\n          <div class=\"stat-cell\"><div class=\"stat-label\">Expected Value (EV)</div><div class=\"stat-val ${evCls}\">${res.evUsd >= 0 ? \"+\" : \"\"}${fmtUsd(res.evUsd)}</div><div class=\"field-hint mono\">Win payout ${fmtUsd(res.payoutIfWin)}</div></div>\n          <div class=\"stat-cell\"><div class=\"stat-label\">Half-Kelly Stake</div><div class=\"stat-val amber\">${fmtUsd(res.halfKellyUsd)}</div><div class=\"field-hint mono\">${res.halfKellyPct.toFixed(2)}% bankroll (Full ${res.fullKellyPct.toFixed(2)}%)</div></div>\n        `;\n      }\n      if (evBanner) {\n        evBanner.className = res.evUsd > 0 ? \"status-banner good\" : \"status-banner bad\";\n        evBanner.textContent = res.evUsd > 0\n          ? `Positive EV setup (+${res.edgePct.toFixed(2)}% edge). Quarter-Kelly: ${fmtUsd(res.quarterKellyUsd)}, Half-Kelly: ${fmtUsd(res.halfKellyUsd)}, Full-Kelly: ${fmtUsd(res.fullKellyUsd)}.`\n          : `Negative EV setup (${res.edgePct.toFixed(2)}% edge). Kelly recommends $0.00 allocation at this share price.`;\n      }\n      if (location.pathname === \"/polymarket-calc\") {\n        const params = new URLSearchParams({\n          price: String(priceEl.value),\n          prob: String(probEl.value),\n          stake: String(stakeEl.value),\n          bankroll: String(bankEl.value),\n          fee: String(feeEl.value)\n        });\n        history.replaceState(null, \"\", `/polymarket-calc?${params.toString()}`);\n      }\n    } catch (err) {\n      if (evBanner) {\n        evBanner.className = \"status-banner bad\";\n        evBanner.textContent = err.message;\n      }\n    }\n  }\n\n  [priceEl, probEl, stakeEl, bankEl, feeEl].forEach((el) => {\n    if (el) el.addEventListener(\"input\", renderSingle);\n  });\n  if (shareBtn) shareBtn.addEventListener(\"click\", () => copyText(location.href, shareBtn));\n  renderSingle();\n\n  // Multi-outcome arb section (present on /polymarket-calc)\n  const arbRows = $(\"#pm-arb-rows\", root);\n  const arbStakeEl = $(\"#pm-arb-stake\", root);\n  const arbAddBtn = $(\"#pm-arb-add\", root);\n  const arbStatus = $(\"#pm-arb-status\", root);\n  const arbTable = $(\"#pm-arb-tbody\", root);\n\n  if (arbRows && arbStakeEl && arbStatus && arbTable) {\n    function renderArb() {\n      const rows = $$(\"[data-arb-row]\", arbRows);\n      const outcomes = rows.map((r, idx) => ({\n        label: $(\"[data-arb-label]\", r)?.value || `Outcome ${idx + 1}`,\n        price: Number($(\"[data-arb-price]\", r)?.value)\n      }));\n      try {\n        const res = calculateMultiOutcomeArb(outcomes, arbStakeEl.value);\n        arbStatus.className = res.isArb ? \"status-banner good\" : \"status-banner amber\";\n        arbStatus.textContent = res.isArb\n          ? `ARBITRAGE DETECTED: Sum of shares = ${res.sumProbPct.toFixed(2)}% (${Math.abs(res.overroundPct).toFixed(2)}% discount). Guaranteed profit: +${fmtUsd(res.guaranteedProfit)} (+${res.guaranteedRoiPct.toFixed(2)}% ROI).`\n          : `No Dutch-book arb: Sum of shares = ${res.sumProbPct.toFixed(2)}% (+${res.overroundPct.toFixed(2)}% house overround/vig).`;\n        arbTable.innerHTML = res.allocations\n          .map((a) => `<tr>\n            <td>${esc(a.label)}</td>\n            <td class=\"num\">$${a.price.toFixed(3)}</td>\n            <td class=\"num\">${a.impliedPct.toFixed(2)}%</td>\n            <td class=\"num\">${fmtUsd(a.stakeUsd)}</td>\n            <td class=\"num\">${a.shares.toFixed(2)}</td>\n          </tr>`)\n          .join(\"\");\n      } catch (err) {\n        arbStatus.className = \"status-banner bad\";\n        arbStatus.textContent = err.message;\n        arbTable.innerHTML = \"\";\n      }\n    }\n\n    arbRows.addEventListener(\"input\", renderArb);\n    arbStakeEl.addEventListener(\"input\", renderArb);\n    if (arbAddBtn) {\n      arbAddBtn.addEventListener(\"click\", () => {\n        const count = $$(\"[data-arb-row]\", arbRows).length + 1;\n        if (count > 8) return;\n        const div = document.createElement(\"div\");\n        div.className = \"field-grid\";\n        div.setAttribute(\"data-arb-row\", \"\");\n        div.innerHTML = `<div class=\"field\"><input type=\"text\" data-arb-label value=\"Outcome ${count}\" aria-label=\"Outcome label\"></div>\n          <div class=\"field\"><input type=\"number\" step=\"0.01\" min=\"0.01\" max=\"0.99\" data-arb-price value=\"0.20\" aria-label=\"Outcome share price\"></div>`;\n        arbRows.appendChild(div);\n        renderArb();\n      });\n    }\n    renderArb();\n  }\n}\n\n// --- Local Dev Utils (/dev-utils) ---\nfunction initDevUtils() {\n  const root = $(\"[data-tool='dev-utils']\");\n  if (!root) return;\n\n  // JWT\n  const jwtIn = $(\"#du-jwt-in\", root);\n  const jwtHeader = $(\"#du-jwt-header\", root);\n  const jwtPayload = $(\"#du-jwt-payload\", root);\n  const jwtStatus = $(\"#du-jwt-status\", root);\n  function renderJwt() {\n    if (!jwtIn) return;\n    try {\n      const d = decodeJwtLocal(jwtIn.value);\n      if (jwtHeader) jwtHeader.textContent = JSON.stringify(d.header, null, 2);\n      if (jwtPayload) jwtPayload.textContent = JSON.stringify(d.payload, null, 2);\n      if (jwtStatus) {\n        if (d.claims.expIso) {\n          jwtStatus.className = d.claims.expired ? \"status-banner amber\" : \"status-banner good\";\n          jwtStatus.textContent = `Decoded locally (signature not verified). exp: ${d.claims.expIso} (${d.claims.expired ? \"expired\" : \"active\"}).`;\n        } else {\n          jwtStatus.className = \"status-banner good\";\n          jwtStatus.textContent = \"Decoded locally (no exp claim present; signature not verified).\";\n        }\n      }\n    } catch (err) {\n      if (jwtStatus) {\n        jwtStatus.className = \"status-banner bad\";\n        jwtStatus.textContent = err.message;\n      }\n      if (jwtHeader) jwtHeader.textContent = \"\";\n      if (jwtPayload) jwtPayload.textContent = \"\";\n    }\n  }\n  if (jwtIn) {\n    jwtIn.addEventListener(\"input\", renderJwt);\n    renderJwt();\n  }\n\n  // JSON\n  const jsonIn = $(\"#du-json-in\", root);\n  const jsonOut = $(\"#du-json-out\", root);\n  const jsonStatus = $(\"#du-json-status\", root);\n  let jsonMode = \"pretty\";\n  function renderJson() {\n    if (!jsonIn) return;\n    try {\n      const res = formatJsonLocal(jsonIn.value, jsonMode);\n      if (jsonOut) jsonOut.textContent = res.output;\n      if (jsonStatus) {\n        jsonStatus.className = \"status-banner good\";\n        jsonStatus.textContent = `Valid JSON (${jsonMode}) · ${res.bytes.toLocaleString()} bytes`;\n      }\n    } catch (err) {\n      if (jsonStatus) {\n        jsonStatus.className = \"status-banner bad\";\n        jsonStatus.textContent = `JSON Parse Error: ${err.message}`;\n      }\n    }\n  }\n  $$(\"[data-json-mode]\", root).forEach((btn) => {\n    btn.addEventListener(\"click\", () => {\n      jsonMode = btn.getAttribute(\"data-json-mode\");\n      renderJson();\n    });\n  });\n  const copyJsonBtn = $(\"#du-json-copy\", root);\n  if (copyJsonBtn && jsonOut) copyJsonBtn.addEventListener(\"click\", () => copyText(jsonOut.textContent, copyJsonBtn));\n  if (jsonIn) {\n    jsonIn.addEventListener(\"input\", renderJson);\n    renderJson();\n  }\n\n  // Base64 & Hex\n  const codecIn = $(\"#du-codec-in\", root);\n  const b64Out = $(\"#du-b64-out\", root);\n  const hexOut = $(\"#du-hex-out\", root);\n  const codecErr = $(\"#du-codec-err\", root);\n  const encBtn = $(\"#du-encode-btn\", root);\n  const decB64Btn = $(\"#du-dec-b64-btn\", root);\n  const decHexBtn = $(\"#du-dec-hex-btn\", root);\n\n  function encodeAll() {\n    if (!codecIn) return;\n    try {\n      if (b64Out) b64Out.textContent = base64EncodeUtf8(codecIn.value);\n      if (hexOut) hexOut.textContent = hexEncodeUtf8(codecIn.value);\n      if (codecErr) {\n        codecErr.className = \"status-banner good\";\n        codecErr.textContent = \"Encoded UTF-8 text to Base64 and Hex locally.\";\n      }\n    } catch (err) {\n      if (codecErr) {\n        codecErr.className = \"status-banner bad\";\n        codecErr.textContent = err.message;\n      }\n    }\n  }\n  if (encBtn) encBtn.addEventListener(\"click\", encodeAll);\n  if (decB64Btn) {\n    decB64Btn.addEventListener(\"click\", () => {\n      try {\n        const decoded = base64DecodeUtf8(codecIn.value);\n        if (b64Out) b64Out.textContent = decoded;\n        if (hexOut) hexOut.textContent = hexEncodeUtf8(decoded);\n        if (codecErr) {\n          codecErr.className = \"status-banner good\";\n          codecErr.textContent = \"Decoded Base64/Base64URL to UTF-8 text.\";\n        }\n      } catch (err) {\n        if (codecErr) {\n          codecErr.className = \"status-banner bad\";\n          codecErr.textContent = `Base64 decode failed: ${err.message}`;\n        }\n      }\n    });\n  }\n  if (decHexBtn) {\n    decHexBtn.addEventListener(\"click\", () => {\n      try {\n        const decoded = hexDecodeUtf8(codecIn.value);\n        if (hexOut) hexOut.textContent = decoded;\n        if (b64Out) b64Out.textContent = base64EncodeUtf8(decoded);\n        if (codecErr) {\n          codecErr.className = \"status-banner good\";\n          codecErr.textContent = \"Decoded Hex bytes to UTF-8 text.\";\n        }\n      } catch (err) {\n        if (codecErr) {\n          codecErr.className = \"status-banner bad\";\n          codecErr.textContent = `Hex decode failed: ${err.message}`;\n        }\n      }\n    });\n  }\n  if (codecIn) {\n    codecIn.addEventListener(\"input\", encodeAll);\n    encodeAll();\n  }\n\n  // Timestamp\n  const tsIn = $(\"#du-ts-in\", root);\n  const tsNowBtn = $(\"#du-ts-now\", root);\n  const tsOut = $(\"#du-ts-out\", root);\n  function renderTs() {\n    if (!tsIn || !tsOut) return;\n    try {\n      const r = convertTimestamp(tsIn.value);\n      tsOut.innerHTML = `\n        <div class=\"stat-cell\"><div class=\"stat-label\">Unix Seconds</div><div class=\"stat-val\">${r.unixSeconds}</div></div>\n        <div class=\"stat-cell\"><div class=\"stat-label\">Unix Milliseconds</div><div class=\"stat-val\">${r.unixMillis}</div></div>\n        <div class=\"stat-cell\"><div class=\"stat-label\">ISO-8601 (UTC)</div><div class=\"stat-val\">${esc(r.isoUtc)}</div></div>\n        <div class=\"stat-cell\"><div class=\"stat-label\">RFC-2822 (UTC)</div><div class=\"stat-val\">${esc(r.rfc2822)}</div></div>\n      `;\n    } catch (err) {\n      tsOut.innerHTML = `<div class=\"status-banner bad\">${esc(err.message)}</div>`;\n    }\n  }\n  if (tsNowBtn && tsIn) {\n    tsNowBtn.addEventListener(\"click\", () => {\n      tsIn.value = String(Math.floor(Date.now() / 1000));\n      renderTs();\n    });\n  }\n  if (tsIn) {\n    tsIn.addEventListener(\"input\", renderTs);\n    renderTs();\n  }\n}\n\n// --- Cron & Regex Lab (/cron-regex) ---\nfunction initCronRegex() {\n  const root = $(\"[data-tool='cron-regex']\");\n  if (!root) return;\n\n  // Cron\n  const cronIn = $(\"#cr-expr\", root);\n  const cronSummary = $(\"#cr-summary\", root);\n  const cronFields = $(\"#cr-fields\", root);\n  const cronRuns = $(\"#cr-runs\", root);\n\n  function renderCron() {\n    if (!cronIn) return;\n    try {\n      const res = explainAndScheduleCron(cronIn.value, new Date(), 10);\n      if (cronSummary) {\n        cronSummary.className = \"status-banner good\";\n        cronSummary.textContent = res.summary;\n      }\n      if (cronFields) {\n        cronFields.innerHTML = res.fields\n          .map((f) => `<div class=\"stat-cell\"><div class=\"stat-label\">${esc(f.label)}</div><div class=\"stat-val\">${esc(f.raw)}</div><div class=\"field-hint\">${f.count} value(s)</div></div>`)\n          .join(\"\");\n      }\n      if (cronRuns) {\n        cronRuns.innerHTML = res.nextRuns\n          .map((iso, i) => `<tr><td class=\"mono\">#${i + 1}</td><td class=\"mono\">${esc(iso)}</td><td class=\"mono\">${esc(new Date(iso).toUTCString())}</td></tr>`)\n          .join(\"\");\n      }\n    } catch (err) {\n      if (cronSummary) {\n        cronSummary.className = \"status-banner bad\";\n        cronSummary.textContent = err.message;\n      }\n      if (cronRuns) cronRuns.innerHTML = \"\";\n    }\n  }\n  if (cronIn) {\n    cronIn.addEventListener(\"input\", renderCron);\n    renderCron();\n  }\n  $$(\"[data-cron-preset]\", root).forEach((chip) => {\n    chip.addEventListener(\"click\", () => {\n      if (cronIn) {\n        cronIn.value = chip.getAttribute(\"data-cron-preset\");\n        renderCron();\n      }\n    });\n  });\n\n  // Regex\n  const rxPat = $(\"#rx-pattern\", root);\n  const rxFlags = $(\"#rx-flags\", root);\n  const rxText = $(\"#rx-text\", root);\n  const rxRep = $(\"#rx-replace\", root);\n  const rxStatus = $(\"#rx-status\", root);\n  const rxHighlight = $(\"#rx-highlight\", root);\n  const rxMatches = $(\"#rx-matches\", root);\n  const rxRepOut = $(\"#rx-replace-out\", root);\n\n  function renderRegex() {\n    if (!rxPat || !rxText) return;\n    try {\n      const pattern = rxPat.value;\n      const flags = rxFlags?.value || \"g\";\n      const text = rxText.value;\n      const rep = rxRep && rxRep.value !== \"\" ? rxRep.value : null;\n      const res = testRegexLocal(pattern, flags, text, rep);\n      if (rxStatus) {\n        rxStatus.className = \"status-banner good\";\n        rxStatus.textContent = `${res.matches.length} match(es) found with /${pattern}/${flags}`;\n      }\n      if (rxHighlight) {\n        if (!res.matches.length) {\n          rxHighlight.textContent = text;\n        } else {\n          let out = \"\";\n          let cursor = 0;\n          res.matches.forEach((m) => {\n            if (m.index >= cursor) {\n              out += esc(text.slice(cursor, m.index));\n              out += `<mark class=\"rx-hit\">${esc(m.match)}</mark>`;\n              cursor = m.index + m.match.length;\n            }\n          });\n          out += esc(text.slice(cursor));\n          rxHighlight.innerHTML = out;\n        }\n      }\n      if (rxMatches) {\n        if (!res.matches.length) {\n          rxMatches.innerHTML = `<tr><td colspan=\"3\" class=\"field-hint\">No matches.</td></tr>`;\n        } else {\n          rxMatches.innerHTML = res.matches\n            .slice(0, 50)\n            .map((m, i) => `<tr><td class=\"mono\">#${i + 1} @ ${m.index}</td><td class=\"mono\">${esc(m.match)}</td><td class=\"mono\">${m.groups.length ? esc(JSON.stringify(m.groups)) : \"—\"}</td></tr>`)\n            .join(\"\");\n        }\n      }\n      if (rxRepOut) {\n        rxRepOut.textContent = res.replaced !== null ? res.replaced : \"Enter a replacement template above to preview output.\";\n      }\n    } catch (err) {\n      if (rxStatus) {\n        rxStatus.className = \"status-banner bad\";\n        rxStatus.textContent = `Regex Error: ${err.message}`;\n      }\n    }\n  }\n  [rxPat, rxFlags, rxText, rxRep].forEach((el) => {\n    if (el) el.addEventListener(\"input\", renderRegex);\n  });\n  $$(\"[data-rx-preset]\", root).forEach((chip) => {\n    chip.addEventListener(\"click\", () => {\n      if (rxPat) rxPat.value = chip.getAttribute(\"data-rx-preset\");\n      if (rxFlags) rxFlags.value = chip.getAttribute(\"data-rx-flags\") || \"g\";\n      renderRegex();\n    });\n  });\n  renderRegex();\n}\n\n// --- Telegram Mini App (/tma) ---\nfunction initTma(boot) {\n  if (!document.body.classList.contains(\"tma-mode\")) return;\n  try {\n    if (window.Telegram && window.Telegram.WebApp) {\n      window.Telegram.WebApp.ready();\n      window.Telegram.WebApp.expand();\n    }\n  } catch {}\n\n  const adBtn = $(\"#tma-adsgram-btn\");\n  const adStatus = $(\"#tma-adsgram-status\");\n  if (adBtn && boot.adsgramBlockId) {\n    adBtn.addEventListener(\"click\", async () => {\n      if (!window.Adsgram || typeof window.Adsgram.init !== \"function\") {\n        if (adStatus) adStatus.textContent = \"Adsgram SDK available inside Telegram WebApp.\";\n        return;\n      }\n      try {\n        const controller = window.Adsgram.init({ blockId: String(boot.adsgramBlockId) });\n        await controller.show();\n        if (adStatus) adStatus.textContent = \"Thank you for supporting MoniTools.\";\n      } catch (err) {\n        if (adStatus) adStatus.textContent = err?.description || \"Ad closed before completion.\";\n      }\n    });\n  }\n}\n\n// --- Bootstrap ---\ndocument.addEventListener(\"DOMContentLoaded\", () => {\n  const boot = readBootData();\n  initTabs(document);\n  initSwapWidgets(boot);\n  initLlmCalculator(boot);\n  initEvmDecoder(boot);\n  initPolymarketCalc();\n  initDevUtils();\n  initCronRegex();\n  initTma(boot);\n});\n\n})();";

const POPULAR_ASSETS = [
  { id: "btc-bitcoin", label: "BTC — Bitcoin" },
  { id: "eth-ethereum", label: "ETH — Ethereum" },
  { id: "usdt-ethereum", label: "USDT — Ethereum (ERC-20)" },
  { id: "usdc-ethereum", label: "USDC — Ethereum (ERC-20)" },
  { id: "usdt-ton", label: "USDT — TON Network" },
  { id: "usdt-tron", label: "USDT — Tron (TRC-20)" },
  { id: "sol-solana", label: "SOL — Solana" },
  { id: "ltc-litecoin", label: "LTC — Litecoin" },
  { id: "xmr-monero", label: "XMR — Monero" },
  { id: "eth-base", label: "ETH — Base" },
  { id: "usdc-base", label: "USDC — Base" },
  { id: "eth-arbitrum", label: "ETH — Arbitrum One" },
  { id: "usdc-arbitrum", label: "USDC — Arbitrum One" },
  { id: "bnb-bsc", label: "BNB — BNB Smart Chain" },
  { id: "usdt-bsc", label: "USDT — BNB Smart Chain" },
  { id: "doge-doge", label: "DOGE — Dogecoin" },
  { id: "trx-tron", label: "TRX — Tron" },
  { id: "xrp-ripple", label: "XRP — XRP Ledger" },
  { id: "avax-avax", label: "AVAX — Avalanche C-Chain" },
  { id: "usdc-avax", label: "USDC — Avalanche C-Chain" },
  { id: "pol-polygon", label: "POL — Polygon PoS" },
  { id: "usdc-polygon", label: "USDC — Polygon PoS" },
  { id: "dash-dash", label: "DASH — Dash" }
];

const ICONS = {
  brand: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h16"/><circle cx="18" cy="12" r="2"/></svg>`,
  "llm-cost": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6M9 13h4M9 17h6"/></svg>`,
  "evm-decoder": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 19 12 12 22 5 12 12 2"/><path d="M5 12h14"/></svg>`,
  "polymarket-calc": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg>`,
  "dev-utils": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="8 9 4 12 8 15"/><polyline points="16 9 20 12 16 15"/><line x1="13" y1="6" x2="11" y2="18"/></svg>`,
  "cron-regex": `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>`,
  swap: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h11l-3-3"/><path d="M17 17H6l3 3"/></svg>`
};

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeJson(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

function renderAssetOptions(selectedId) {
  return POPULAR_ASSETS.map(
    (a) => `<option value="${esc(a.id)}"${a.id === selectedId ? " selected" : ""}>${esc(a.label)}</option>`
  ).join("");
}

function renderRelayAssetOptions(selectedId) {
  return RELAY_ASSETS.map(
    (a) => `<option value="${esc(a.id)}" data-decimals="${a.decimals}" data-symbol="${esc(a.symbol)}"${a.id === selectedId ? " selected" : ""}>${esc(a.label)}</option>`
  ).join("");
}

function renderSwapDesk({
  from = "btc-bitcoin",
  to = "usdt-ethereum",
  amount = "0.1",
  affiliateConfigured = false,
  compact = false
}) {
  const uid = compact ? "tma" : "main";
  const shiftSection = affiliateConfigured
    ? `<form data-shift-form class="stack" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border)">
        <div class="field-grid">
          <div class="field">
            <label>Destination Settle Address</label>
            <input type="text" name="settleAddress" required placeholder="Recipient wallet address on settle network">
          </div>
          <div class="field">
            <label>Refund Address (Optional)</label>
            <input type="text" name="refundAddress" placeholder="Return address if deposit falls outside bounds">
          </div>
        </div>
        <div class="btn-row">
          <select name="shiftType" aria-label="Shift rate type" style="width:auto">
            <option value="variable">Variable Rate Shift</option>
            <option value="fixed">Fixed Rate Quote (exact amount)</option>
          </select>
          <button type="submit" class="btn btn-primary">Create Non-Custodial Shift</button>
        </div>
        <div data-shift-result class="field-hint">Non-custodial settlement via SideShift v2. Affiliate commission (0.5%) is included in SideShift's quoted spread.</div>
      </form>`
    : `<div class="status-banner" style="margin-top:14px">
        <strong>Read-only live quote mode.</strong> Live rates, min/max limits, and network availability stream directly from SideShift v2 with zero signup or KYC. Direct shift execution activates automatically when <span class="mono">SIDESHIFT_AFFILIATE_ID</span> is configured on the Worker.
      </div>`;

  return `<div class="panel" data-swap-widget>
    <div class="panel-header">
      <h2>${compact ? "Instant Cross-Chain Quote" : "Live 197-Coin & 59-Chain Swap Desk"}</h2>
      <span class="tag live" data-swap-badge><span class="dot"></span>SideShift v2 + Relay</span>
    </div>
    <div class="swap-mode-bar" role="tablist" aria-label="Swap routing engine">
      <button type="button" class="swap-mode-btn active" role="tab" aria-selected="true" data-swap-mode-btn="sideshift">
        SideShift 197-Coin (BTC/XMR/TON/Global)
        <span class="mode-sub">Non-custodial UTXO + EVM + TON + SOL</span>
      </button>
      <button type="button" class="swap-mode-btn" role="tab" aria-selected="false" data-swap-mode-btn="relay">
        Relay 59-Chain EVM Bridge (Zero Geo-Block, 0.25%)
        <span class="mode-sub">Permissionless US &amp; Global EVM instant bridge</span>
      </button>
    </div>
    <div data-swap-pane="sideshift">
      <div class="field-grid">
        <div class="field">
          <label for="swap-from-${uid}">Send Asset & Network</label>
          <select id="swap-from-${uid}" data-swap-from>${renderAssetOptions(from)}</select>
        </div>
        <div class="field">
          <label for="swap-to-${uid}">Receive Asset & Network</label>
          <select id="swap-to-${uid}" data-swap-to>${renderAssetOptions(to)}</select>
        </div>
      </div>
      <div class="field-grid swap-amount-row" style="margin-top:12px;align-items:end">
        <div class="field">
          <label for="swap-amt-${uid}">Deposit Amount</label>
          <input id="swap-amt-${uid}" type="number" step="any" min="0" data-swap-amount value="${esc(amount)}">
        </div>
        <div class="btn-row">
          <button type="button" class="btn" data-swap-flip>Flip Pair</button>
          <button type="button" class="btn" data-swap-refresh>Refresh Rate</button>
          ${compact ? "" : `<button type="button" class="btn" data-load-coins>Load All 197 Coins</button>`}
        </div>
      </div>
      <div class="stat-strip">
        <div class="stat-cell">
          <div class="stat-label">Live Exchange Rate</div>
          <div class="stat-val" data-swap-rate>Loading...</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">Estimated Receive</div>
          <div class="stat-val amber" data-swap-est>—</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">Min Deposit</div>
          <div class="stat-val" data-swap-min>—</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">Max Deposit</div>
          <div class="stat-val" data-swap-max>—</div>
        </div>
      </div>
      <div data-swap-status class="status-banner">Connecting to SideShift v2 quote endpoint...</div>
      <div data-swap-meta class="field-hint mono" style="margin-top:8px">Source: SideShift.ai v2 · Zero KYC · Non-custodial</div>
      ${shiftSection}
    </div>
    <div data-swap-pane="relay" hidden>
      <div class="field-grid">
        <div class="field">
          <label for="relay-from-${uid}">Origin Chain &amp; Token</label>
          <select id="relay-from-${uid}" data-relay-from>${renderRelayAssetOptions("8453:0x0000000000000000000000000000000000000000")}</select>
        </div>
        <div class="field">
          <label for="relay-to-${uid}">Destination Chain &amp; Token</label>
          <select id="relay-to-${uid}" data-relay-to>${renderRelayAssetOptions("42161:0xaf88d065e77c8cC2239327C5EDb3A432268e5831")}</select>
        </div>
      </div>
      <div class="field-grid swap-amount-row" style="margin-top:12px;align-items:end">
        <div class="field">
          <label for="relay-amt-${uid}">Bridge / Swap Amount</label>
          <input id="relay-amt-${uid}" type="number" step="any" min="0" data-relay-amount value="0.1">
        </div>
        <div class="btn-row">
          <button type="button" class="btn" data-relay-flip>Flip Chains</button>
          <button type="button" class="btn btn-primary" data-relay-refresh>Get Relay Quote</button>
        </div>
      </div>
      <div class="field" style="margin-top:10px">
        <label for="relay-user-${uid}">Sender EVM Wallet (Optional — for executable calldata)</label>
        <input id="relay-user-${uid}" type="text" data-relay-user placeholder="0x... (leave blank for instant read-only quote)">
      </div>
      <div class="stat-strip">
        <div class="stat-cell">
          <div class="stat-label">Estimated Receive</div>
          <div class="stat-val amber" data-relay-out>—</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">Rate / Impact</div>
          <div class="stat-val" data-relay-rate>—</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">Est. Bridge Time</div>
          <div class="stat-val" data-relay-time>—</div>
        </div>
        <div class="stat-cell">
          <div class="stat-label">App Fee (0.25%)</div>
          <div class="stat-val" data-relay-fee>—</div>
        </div>
      </div>
      <div data-relay-status class="status-banner">Permissionless 59-chain EVM bridge via Relay.link — zero geo-block, works in US &amp; globally.</div>
      <div data-relay-meta class="field-hint mono" style="margin-top:8px">Source: Relay.link · 25 bps app fee · Non-custodial</div>
    </div>
  </div>`;
}

function renderEcosystemStrip() {
  return `<section class="section-block" aria-label="Related Moni services">
    <div class="section-bar">
      <h2 class="section-title">Companion Global Tools</h2>
      <span class="field-hint">Zero-KYC sibling services on monis.dpdns.org</span>
    </div>
    <div class="eco-strip">
      ${ECOSYSTEM_LINKS.map(
        (e) => `<a class="eco-item" href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">
          <div class="eco-top">
            <span class="eco-name">${esc(e.name)}</span>
            <span class="tag amber">${esc(e.badge)}</span>
          </div>
          <p class="eco-desc">${esc(e.summary)}</p>
        </a>`
      ).join("")}
    </div>
  </section>`;
}

function renderShell({ pathname, baseUrl, swapPair = null, bodyHtml, bootData = {}, tma = false, adsgramBlockId = "" }) {
  const meta = buildRouteMeta(pathname, baseUrl, swapPair);
  const jsonLd = buildJsonLd(meta);
  const navItems = [
    { path: "/", label: "Hub" },
    { path: "/llm-cost", label: "LLM Cost" },
    { path: "/evm-decoder", label: "EVM Decoder" },
    { path: "/polymarket-calc", label: "Polymarket" },
    { path: "/dev-utils", label: "Dev Utils" },
    { path: "/cron-regex", label: "Cron & Regex" },
    { path: "/swap", label: "Swap (197)" },
    { path: "/tma", label: "Mini App" }
  ];

  const tmaScripts = tma
    ? `<script src="https://telegram.org/js/telegram-web-app.js" defer></script>${
        adsgramBlockId ? `<script src="https://sad.adsgram.ai/js/sad.min.js" defer></script>` : ""
      }`
    : "";

  const headerHtml = tma
    ? `<header class="site-header">
        <div class="header-inner" style="max-width:500px;min-height:48px">
          <a class="brand" href="/tma"><span class="brand-mark">${ICONS.brand}</span>${APP_NAME}</a>
          <a class="nav-link" href="/">Full Web Hub</a>
        </div>
      </header>`
    : `<header class="site-header">
        <div class="header-inner">
          <a class="brand" href="/"><span class="brand-mark">${ICONS.brand}</span>${APP_NAME}</a>
          <nav class="nav-links" aria-label="Primary navigation">
            ${navItems
              .map((item) => {
                const isActive =
                  item.path === "/"
                    ? pathname === "/"
                    : pathname === item.path || pathname.startsWith(item.path + "/");
                return `<a class="nav-link${isActive ? " active" : ""}" href="${item.path}">${esc(item.label)}</a>`;
              })
              .join("")}
          </nav>
        </div>
      </header>`;

  const footerHtml = tma
    ? ""
    : `<footer class="site-footer">
        <div class="footer-inner">
          <div>${APP_NAME} · Browser-local developer utilities & non-custodial SideShift v2 quotes</div>
          <div class="footer-links">
            <a href="/swap">Swap Directory</a>
            <a href="/tma">Telegram Mini App</a>
            <a href="/api/health">API Health</a>
            <a href="/llms.txt">llms.txt</a>
            <a href="/sitemap.xml">Sitemap</a>
            <a href="https://sharp.monis.dpdns.org" target="_blank" rel="noopener noreferrer">Sharp</a>
            <a href="https://route.monis.dpdns.org" target="_blank" rel="noopener noreferrer">AgentRoute</a>
          </div>
        </div>
      </footer>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(meta.title)}</title>
  <meta name="description" content="${esc(meta.description)}">
  <link rel="canonical" href="${esc(meta.canonical)}">
  <meta property="og:title" content="${esc(meta.title)}">
  <meta property="og:description" content="${esc(meta.description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${esc(meta.canonical)}">
  <meta property="og:site_name" content="${esc(meta.siteName)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${esc(meta.title)}">
  <meta name="twitter:description" content="${esc(meta.description)}">
  <meta name="theme-color" content="#0b0d10">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script type="application/ld+json">${jsonLd}</script>
  ${tmaScripts}
  <style>${STYLE_CSS}</style>
</head>
<body${tma ? ' class="tma-mode"' : ""}>
  ${headerHtml}
  <main class="container">${bodyHtml}</main>
  ${footerHtml}
  <script id="mt-data" type="application/json">${safeJson(bootData)}</script>
  <script>${CLIENT_JS}</script>
</body>
</html>`;
}

function renderHomePage({ baseUrl, affiliateConfigured }) {
  const ledgerRows = TOOLS.map(
    (t) => `<a class="ledger-row" href="${t.path}">
      <span class="ledger-icon">${ICONS[t.id] || ICONS.brand}</span>
      <div>
        <div class="ledger-title">${esc(t.name)} <span class="ledger-cat">${esc(t.category)}</span></div>
        <p class="ledger-desc">${esc(t.tagline)}</p>
      </div>
      <span class="ledger-arrow">Open →</span>
    </a>`
  ).join("");

  const topPairs = SWAP_PAIRS.slice(0, 12)
    .map(
      (p) => `<a class="pair-link" href="/swap/${p.slug}">
        <span class="pair-link-title">${esc(p.fromTicker)} → ${esc(p.toTicker)}</span>
        <span class="pair-link-sub">${esc(p.fromNetwork)} to ${esc(p.toNetwork)}</span>
      </a>`
    )
    .join("");

  const bodyHtml = `
    <section class="page-head">
      <div>
        <h1>Developer, AI & Multi-Chain Utility Workbench</h1>
        <p class="page-lead">Six zero-bloat calculators running locally in your browser alongside live 197-coin non-custodial cross-chain swap quotes across Bitcoin, Ethereum, USDT, USDC, TON, Litecoin, Solana, Base, and Arbitrum.</p>
      </div>
      <div class="head-meta">
        <span class="tag live"><span class="dot"></span>197 Coins Live</span>
        <span class="tag">Zero Account / Zero KYC</span>
      </div>
    </section>

    <div class="split-home">
      <div>
        <div class="section-bar">
          <h2 class="section-title">Precision Utilities</h2>
          <span class="field-hint">Instant load · client-local math</span>
        </div>
        <div class="ledger">${ledgerRows}</div>
      </div>
      <div>
        ${renderSwapDesk({ from: "btc-bitcoin", to: "usdt-ethereum", amount: "0.1", affiliateConfigured })}
      </div>
    </div>

    <section class="section-block">
      <div class="section-bar">
        <h2 class="section-title">Popular Cross-Chain Corridors</h2>
        <a class="field-hint" href="/swap">View all ${SWAP_PAIRS.length} corridors →</a>
      </div>
      <div class="pair-grid">${topPairs}</div>
    </section>

    ${renderEcosystemStrip()}
  `;

  return renderShell({ pathname: "/", baseUrl, bodyHtml, bootData: { affiliateConfigured } });
}

function renderLlmCostPage({ baseUrl }) {
  const providers = Array.from(new Set(LLM_MODELS.map((m) => m.provider)));
  const bodyHtml = `
    <section class="page-head">
      <div>
        <h1>LLM Token & API Cost Calculator</h1>
        <p class="page-lead">Estimate token counts locally and compare daily, monthly, and annual spend across OpenAI, Anthropic, Google Gemini, DeepSeek, and Llama with prompt caching and batch discounts.</p>
      </div>
      <div class="head-meta">
        <span class="tag">${LLM_MODELS.length} Models Indexed</span>
        <button type="button" class="btn btn-sm" id="llm-share">Copy Shareable Link</button>
      </div>
    </section>

    <div class="stack" data-tool="llm-cost">
      <div class="grid-2">
        <div class="panel">
          <div class="panel-header">
            <h2>Workload Parameters</h2>
            <span class="field-hint">Updates URL live</span>
          </div>
          <div class="field-grid">
            <div class="field">
              <label for="llm-in">Input Tokens / Request</label>
              <input id="llm-in" type="number" min="0" step="100" value="2000">
            </div>
            <div class="field">
              <label for="llm-out">Output Tokens / Request</label>
              <input id="llm-out" type="number" min="0" step="50" value="600">
            </div>
            <div class="field">
              <label for="llm-req">Requests / Day</label>
              <input id="llm-req" type="number" min="0" step="100" value="1000">
            </div>
            <div class="field">
              <label for="llm-focus">Focus Model</label>
              <select id="llm-focus">
                ${LLM_MODELS.map(
                  (m) => `<option value="${esc(m.id)}"${m.id === "claude-sonnet-4" ? " selected" : ""}>${esc(m.name)} (${esc(m.provider)})</option>`
                ).join("")}
              </select>
            </div>
          </div>
          <div class="field-grid" style="margin-top:12px;align-items:center">
            <div class="field">
              <label for="llm-cache"><span>Prompt Cache Hit Rate</span><span id="llm-cache-val" class="mono">30%</span></label>
              <input id="llm-cache" type="range" min="0" max="100" step="5" value="30">
            </div>
            <div class="field">
              <label for="llm-provider">Provider Filter</label>
              <select id="llm-provider">
                <option value="all">All Providers</option>
                ${providers.map((p) => `<option value="${esc(p)}">${esc(p)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="btn-row" style="margin-top:12px">
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:13px;color:var(--ink-secondary);cursor:pointer">
              <input id="llm-batch" type="checkbox"> Apply Batch API 50% Discount (where supported)
            </label>
          </div>
          <div class="stat-strip">
            <div class="stat-cell"><div class="stat-label">Cost / Request</div><div id="llm-kpi-req" class="stat-val">—</div></div>
            <div class="stat-cell"><div class="stat-label">Monthly (30d)</div><div id="llm-kpi-month" class="stat-val amber">—</div></div>
            <div class="stat-cell"><div class="stat-label">Annual (365d)</div><div id="llm-kpi-year" class="stat-val">—</div></div>
            <div class="stat-cell"><div class="stat-label">Cache/Batch Savings</div><div id="llm-kpi-save" class="stat-val good">—</div></div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2>Local Prompt Token Estimator</h2>
            <span class="field-hint">Never leaves browser</span>
          </div>
          <div class="field">
            <label for="llm-prompt">Paste system prompt, context, or JSON payload</label>
            <textarea id="llm-prompt" rows="7" placeholder="Paste prompt text here to estimate input tokens locally...">You are a strict financial auditor analyzing quarterly revenue filings. Return valid JSON with keys: summary, risks, margins, and citations.</textarea>
          </div>
          <div class="btn-row" style="margin-top:12px;justify-content:space-between">
            <span id="llm-prompt-stats" class="field-hint mono">—</span>
            <button type="button" id="llm-apply-prompt" class="btn btn-primary btn-sm">Use as Input Tokens</button>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h2>Transparent Multi-Model Pricing Matrix (Sorted by Monthly Cost)</h2>
          <span class="field-hint">Reference public API list rates ($ / 1M tokens)</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Model</th>
                <th class="num">In / Cache / Out ($/1M)</th>
                <th class="num">Per Request</th>
                <th class="num">Daily</th>
                <th class="num">Monthly (30d)</th>
                <th class="num">Annual (365d)</th>
              </tr>
            </thead>
            <tbody id="llm-tbody"></tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  return renderShell({ pathname: "/llm-cost", baseUrl, bodyHtml, bootData: { llmModels: LLM_MODELS } });
}

function renderEvmDecoderPage({ baseUrl }) {
  const sigPresets = [
    "transfer(address,uint256)",
    "approve(address,uint256)",
    "balanceOf(address)",
    "swapExactTokensForTokens(uint256,uint256,address[],address,uint256)",
    "Transfer(address,address,uint256)"
  ];
  const sampleCalldata = "0xa9059cbb000000000000000000000000d8da6bf26964af9d7eed9e03e53415d37aa960450000000000000000000000000000000000000000000000000de0b6b3a7640000";

  const bodyHtml = `
    <section class="page-head">
      <div>
        <h1>EVM Unit Converter, Keccak-256 & Calldata Decoder</h1>
        <p class="page-lead">Exact BigInt Wei/Gwei/ETH conversions, pure-JavaScript Ethereum Keccak-256 4-byte selector hashing, ABI word breakdown, and multi-chain gas cost estimation.</p>
      </div>
      <div class="head-meta">
        <span class="tag">Pure JS Keccak-256</span>
        <span class="tag">6 EVM Networks</span>
      </div>
    </section>

    <div class="stack" data-tool="evm-decoder">
      <div class="grid-2">
        <div class="panel">
          <div class="panel-header">
            <h2>Wei / Gwei / ETH Converter</h2>
            <span class="field-hint">BigInt exact</span>
          </div>
          <div class="stack" style="gap:12px">
            <div class="field">
              <label for="evm-eth">ETH (10¹⁸ Wei)</label>
              <input id="evm-eth" type="text" value="1">
            </div>
            <div class="field">
              <label for="evm-gwei">Gwei (10⁹ Wei)</label>
              <input id="evm-gwei" type="text" value="1000000000">
            </div>
            <div class="field">
              <label for="evm-wei">Wei (base unit)</label>
              <input id="evm-wei" type="text" value="1000000000000000000">
            </div>
            <div id="evm-unit-err" class="field-hint">Exact BigInt precision (1 ETH = 10⁹ Gwei = 10¹⁸ Wei).</div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2>Keccak-256 & 4-Byte Selector</h2>
            <button type="button" id="evm-copy-sel" class="btn btn-sm">Copy 4-Byte</button>
          </div>
          <div class="field">
            <label for="evm-sig">Canonical Solidity Function or Event Signature</label>
            <input id="evm-sig" type="text" value="transfer(address,uint256)">
          </div>
          <div class="chip-row" style="margin-top:10px">
            ${sigPresets.map((s) => `<button type="button" class="chip" data-sig-preset="${esc(s)}">${esc(s.split("(")[0])}</button>`).join("")}
          </div>
          <div class="stat-strip">
            <div class="stat-cell">
              <div class="stat-label">4-Byte Selector</div>
              <div id="evm-selector-out" class="stat-val amber">0xa9059cbb</div>
            </div>
          </div>
          <div class="field">
            <label>Full Keccak-256 Digest (Event Topic0)</label>
            <pre id="evm-keccak-out" class="code-out">—</pre>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h2>Calldata Inspector & Multi-Chain Gas Calculator</h2>
          <span class="field-hint">4 gas / zero-byte · 16 gas / non-zero-byte</span>
        </div>
        <div class="field">
          <label for="evm-calldata">Raw Transaction Calldata (Hex)</label>
          <textarea id="evm-calldata" rows="3">${sampleCalldata}</textarea>
        </div>
        <div class="field-grid-3" style="margin-top:12px">
          <div class="field">
            <label for="evm-chain">Network Preset</label>
            <select id="evm-chain">
              ${EVM_CHAINS.map((c) => `<option value="${esc(c.id)}">${esc(c.name)} (${esc(c.symbol)})</option>`).join("")}
            </select>
          </div>
          <div class="field">
            <label for="evm-gas-gwei">Gas Price (Gwei — editable)</label>
            <input id="evm-gas-gwei" type="number" step="any" min="0" value="12">
          </div>
          <div class="field">
            <label for="evm-native-usd">Native Token USD (editable)</label>
            <input id="evm-native-usd" type="number" step="any" min="0" value="2600">
          </div>
        </div>
        <div class="field" style="margin-top:12px;max-width:280px">
          <label for="evm-extra-gas">Contract Execution Gas (above 21,000 intrinsic)</label>
          <input id="evm-extra-gas" type="number" min="0" step="1000" value="44000">
        </div>
        <div id="evm-cd-status" class="status-banner" style="margin-top:14px">—</div>
        <div id="evm-cd-stats" class="stat-strip"></div>
        <div class="table-wrap" style="margin-top:12px">
          <table>
            <thead>
              <tr>
                <th>Word</th>
                <th>32-Byte Hex Slice</th>
                <th>Decoded Address / uint256</th>
              </tr>
            </thead>
            <tbody id="evm-cd-words"></tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  return renderShell({
    pathname: "/evm-decoder",
    baseUrl,
    bodyHtml,
    bootData: { evmSelectors: EVM_SELECTORS, evmChains: EVM_CHAINS }
  });
}

function renderPolymarketCalcPage({ baseUrl }) {
  const bodyHtml = `
    <section class="page-head">
      <div>
        <h1>Prediction Market Implied Odds, EV, Kelly & Arb Calculator</h1>
        <p class="page-lead">Convert binary share prices ($0.01–$0.99) into implied probability, American/Decimal odds, expected value, fractional Kelly position sizing, and multi-outcome arbitrage splits.</p>
      </div>
      <div class="head-meta">
        <button type="button" class="btn btn-sm" id="pm-share">Copy Shareable Link</button>
        <a class="btn btn-primary btn-sm" href="https://sharp.monis.dpdns.org" target="_blank" rel="noopener noreferrer">Live Whale Signals on Sharp →</a>
      </div>
    </section>

    <div class="stack" data-tool="polymarket-calc">
      <div class="panel">
        <div class="panel-header">
          <h2>Single-Outcome EV & Kelly Criterion</h2>
          <span class="field-hint">Binary $1 settlement shares</span>
        </div>
        <div class="field-grid-3">
          <div class="field">
            <label for="pm-price">Market Share Price ($0.01–$0.99)</label>
            <input id="pm-price" type="number" step="0.01" min="0.01" max="0.99" value="0.55">
          </div>
          <div class="field">
            <label for="pm-prob">Your True Probability Estimate (%)</label>
            <input id="pm-prob" type="number" step="0.5" min="0" max="100" value="64">
          </div>
          <div class="field">
            <label for="pm-stake">Planned Position Stake ($)</label>
            <input id="pm-stake" type="number" step="10" min="0" value="100">
          </div>
          <div class="field">
            <label for="pm-bankroll">Total Bankroll ($)</label>
            <input id="pm-bankroll" type="number" step="100" min="0" value="2500">
          </div>
          <div class="field">
            <label for="pm-fee">Taker / Slippage Fee (bps, 100 = 1%)</label>
            <input id="pm-fee" type="number" step="5" min="0" max="500" value="0">
          </div>
        </div>
        <div id="pm-out-strip" class="stat-strip"></div>
        <div id="pm-ev-banner" class="status-banner">—</div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h2>Multi-Outcome Overround & Arbitrage Splitter</h2>
          <button type="button" id="pm-arb-add" class="btn btn-sm">+ Add Outcome</button>
        </div>
        <div class="field" style="max-width:240px;margin-bottom:12px">
          <label for="pm-arb-stake">Total Combined Stake ($)</label>
          <input id="pm-arb-stake" type="number" step="50" min="1" value="1000">
        </div>
        <div id="pm-arb-rows" class="stack" style="gap:8px;margin-bottom:12px">
          <div class="field-grid" data-arb-row>
            <div class="field"><input type="text" data-arb-label value="Outcome A (Yes)" aria-label="Outcome label"></div>
            <div class="field"><input type="number" step="0.01" min="0.01" max="0.99" data-arb-price value="0.46" aria-label="Outcome share price"></div>
          </div>
          <div class="field-grid" data-arb-row>
            <div class="field"><input type="text" data-arb-label value="Outcome B (No / Venue 2)" aria-label="Outcome label"></div>
            <div class="field"><input type="number" step="0.01" min="0.01" max="0.99" data-arb-price value="0.50" aria-label="Outcome share price"></div>
          </div>
        </div>
        <div id="pm-arb-status" class="status-banner">—</div>
        <div class="table-wrap" style="margin-top:12px">
          <table>
            <thead>
              <tr>
                <th>Outcome</th>
                <th class="num">Share Price</th>
                <th class="num">Implied %</th>
                <th class="num">Dutch-Book Stake</th>
                <th class="num">Shares / Payout</th>
              </tr>
            </thead>
            <tbody id="pm-arb-tbody"></tbody>
          </table>
        </div>
      </div>

      <div class="panel" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px">
        <div>
          <h2 style="margin:0 0 4px;font-size:16px">Track Real-Time Polymarket Whale Clusters</h2>
          <p class="field-hint" style="margin:0">Spot coordinated smart-money entries before share prices reprice on Sharp — self-serve USDC Pro ($5 / 7d, $15 / 30d, zero KYC).</p>
        </div>
        <a class="btn btn-primary" href="https://sharp.monis.dpdns.org" target="_blank" rel="noopener noreferrer">Open Sharp Radar →</a>
      </div>
    </div>
  `;

  return renderShell({ pathname: "/polymarket-calc", baseUrl, bodyHtml });
}

function renderDevUtilsPage({ baseUrl }) {
  const sampleJwt = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJkZXYtMTA0MiIsInJvbGUiOiJlbmdpbmVlciIsImlhdCI6MTc5NzAwMDAwMCwiZXhwIjoxODMwMDAwMDAwfQ.signature_placeholder_not_verified";
  const sampleJson = `{"service":"moni-tools","zeroKyc":true,"chains":["bitcoin","ethereum","base","arbitrum","ton"],"version":"1.0.0"}`;

  const bodyHtml = `
    <section class="page-head">
      <div>
        <h1>Local Privacy-First JWT, JSON, Base64/Hex & Timestamp Lab</h1>
        <p class="page-lead">Every calculation runs 100% inside your browser's JavaScript engine. Tokens, payloads, and strings are never sent to our servers or logged anywhere.</p>
      </div>
      <div class="head-meta">
        <span class="tag live"><span class="dot"></span>100% Client-Local</span>
        <span class="tag">Zero Server Logging</span>
      </div>
    </section>

    <div class="panel" data-tool="dev-utils">
      <div class="tab-bar" role="tablist" data-tab-group="devutils">
        <button type="button" class="tab-btn active" role="tab" aria-selected="true" data-tab="jwt">JWT Decoder</button>
        <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab="json">JSON Format & Sort</button>
        <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab="codec">Base64 & Hex</button>
        <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab="time">Unix Timestamp</button>
      </div>

      <div class="tab-panel active" data-tab-panel="devutils" data-panel="jwt">
        <div class="field">
          <label for="du-jwt-in">Encoded JWT String</label>
          <textarea id="du-jwt-in" rows="3">${sampleJwt}</textarea>
        </div>
        <div id="du-jwt-status" class="status-banner" style="margin:12px 0">—</div>
        <div class="grid-2">
          <div class="field">
            <label>Decoded Header</label>
            <pre id="du-jwt-header" class="code-out"></pre>
          </div>
          <div class="field">
            <label>Decoded Payload Claims</label>
            <pre id="du-jwt-payload" class="code-out"></pre>
          </div>
        </div>
      </div>

      <div class="tab-panel" data-tab-panel="devutils" data-panel="json">
        <div class="field">
          <label for="du-json-in">Raw JSON Input</label>
          <textarea id="du-json-in" rows="5">${sampleJson}</textarea>
        </div>
        <div class="btn-row" style="margin:12px 0">
          <button type="button" class="btn btn-primary btn-sm" data-json-mode="pretty">Format (2-space)</button>
          <button type="button" class="btn btn-sm" data-json-mode="sort">Sort Keys</button>
          <button type="button" class="btn btn-sm" data-json-mode="minify">Minify</button>
          <button type="button" id="du-json-copy" class="btn btn-sm">Copy Output</button>
        </div>
        <div id="du-json-status" class="status-banner" style="margin-bottom:12px">—</div>
        <pre id="du-json-out" class="code-out"></pre>
      </div>

      <div class="tab-panel" data-tab-panel="devutils" data-panel="codec">
        <div class="field">
          <label for="du-codec-in">UTF-8 Text, Base64/Base64URL, or Hex String</label>
          <textarea id="du-codec-in" rows="4">MoniTools local UTF-8 encoder — BTC/ETH/TON</textarea>
        </div>
        <div class="btn-row" style="margin:12px 0">
          <button type="button" id="du-encode-btn" class="btn btn-primary btn-sm">Encode UTF-8 → Base64 + Hex</button>
          <button type="button" id="du-dec-b64-btn" class="btn btn-sm">Decode Base64 → UTF-8</button>
          <button type="button" id="du-dec-hex-btn" class="btn btn-sm">Decode Hex → UTF-8</button>
        </div>
        <div id="du-codec-err" class="status-banner" style="margin-bottom:12px">—</div>
        <div class="grid-2">
          <div class="field">
            <label>Base64 Output</label>
            <pre id="du-b64-out" class="code-out"></pre>
          </div>
          <div class="field">
            <label>Hex Output</label>
            <pre id="du-hex-out" class="code-out"></pre>
          </div>
        </div>
      </div>

      <div class="tab-panel" data-tab-panel="devutils" data-panel="time">
        <div class="field-grid" style="align-items:end">
          <div class="field">
            <label for="du-ts-in">Unix Epoch (seconds or ms) or ISO-8601 Date</label>
            <input id="du-ts-in" type="text" value="1797168000">
          </div>
          <div class="btn-row">
            <button type="button" id="du-ts-now" class="btn btn-primary">Use Current UTC Now</button>
          </div>
        </div>
        <div id="du-ts-out" class="stat-strip" style="margin-top:14px"></div>
      </div>
    </div>
  `;

  return renderShell({ pathname: "/dev-utils", baseUrl, bodyHtml });
}

function renderCronRegexPage({ baseUrl }) {
  const cronPresets = [
    { label: "Every 5 min", val: "*/5 * * * *" },
    { label: "Weekdays 09:00", val: "0 9 * * 1-5" },
    { label: "Daily midnight", val: "0 0 * * *" },
    { label: "1st of month", val: "0 6 1 * *" },
    { label: "Every 15m biz hrs", val: "*/15 8-18 * * MON-FRI" }
  ];
  const rxPresets = [
    { label: "EVM Address", pat: "0x[a-fA-F0-9]{40}", flags: "g" },
    { label: "ISO Date", pat: "(\\d{4})-(\\d{2})-(\\d{2})", flags: "g" },
    { label: "Email", pat: "([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})", flags: "g" },
    { label: "UUID v4", pat: "[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}", flags: "gi" }
  ];

  const bodyHtml = `
    <section class="page-head">
      <div>
        <h1>Cron Expression Explainer & Live Regex Tester</h1>
        <p class="page-lead">Verify standard 5-field cron schedules with exact next 10 UTC trigger timestamps, and debug JavaScript regular expressions with capture groups and replacements.</p>
      </div>
      <div class="head-meta">
        <span class="tag">UTC Schedule Engine</span>
        <span class="tag">Client-Local</span>
      </div>
    </section>

    <div class="stack" data-tool="cron-regex">
      <div class="panel">
        <div class="panel-header">
          <h2>5-Field Cron Explainer & Next 10 UTC Runs</h2>
          <span class="field-hint mono">min hour dom month dow</span>
        </div>
        <div class="field">
          <label for="cr-expr">Cron Expression</label>
          <input id="cr-expr" type="text" value="*/15 9-17 * * 1-5">
        </div>
        <div class="chip-row" style="margin:10px 0 14px">
          ${cronPresets.map((p) => `<button type="button" class="chip" data-cron-preset="${esc(p.val)}">${esc(p.label)}</button>`).join("")}
        </div>
        <div id="cr-summary" class="status-banner">—</div>
        <div id="cr-fields" class="stat-strip"></div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Run</th>
                <th>ISO-8601 (UTC)</th>
                <th>Readable UTC</th>
              </tr>
            </thead>
            <tbody id="cr-runs"></tbody>
          </table>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h2>Regular Expression Tester</h2>
          <span class="field-hint">ECMAScript RegExp</span>
        </div>
        <div class="field-grid">
          <div class="field">
            <label for="rx-pattern">Pattern</label>
            <input id="rx-pattern" type="text" value="0x[a-fA-F0-9]{40}">
          </div>
          <div class="field">
            <label for="rx-flags">Flags (g, i, m, s, u)</label>
            <input id="rx-flags" type="text" value="g">
          </div>
        </div>
        <div class="chip-row" style="margin:10px 0 12px">
          ${rxPresets.map((p) => `<button type="button" class="chip" data-rx-preset="${esc(p.pat)}" data-rx-flags="${esc(p.flags)}">${esc(p.label)}</button>`).join("")}
        </div>
        <div class="field">
          <label for="rx-text">Test Input String</label>
          <textarea id="rx-text" rows="3">Treasury: 0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045 settled on 2026-12-13 to ops@monis.dpdns.org and 0x000000000000000000000000000000000000dEaD.</textarea>
        </div>
        <div class="field" style="margin-top:12px">
          <label for="rx-replace">Replacement Template (optional, supports $1, $&)</label>
          <input id="rx-replace" type="text" placeholder="e.g. [REDACTED_ADDR]">
        </div>
        <div id="rx-status" class="status-banner" style="margin:12px 0">—</div>
        <div class="grid-2">
          <div class="field">
            <label>Highlighted Matches</label>
            <pre id="rx-highlight" class="code-out"></pre>
          </div>
          <div class="field">
            <label>Replacement Output</label>
            <pre id="rx-replace-out" class="code-out"></pre>
          </div>
        </div>
        <div class="table-wrap" style="margin-top:12px">
          <table>
            <thead>
              <tr>
                <th>Match / Offset</th>
                <th>Matched Text</th>
                <th>Capture Groups</th>
              </tr>
            </thead>
            <tbody id="rx-matches"></tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  return renderShell({ pathname: "/cron-regex", baseUrl, bodyHtml });
}

function renderSwapIndexPage({ baseUrl, affiliateConfigured }) {
  const pairCards = SWAP_PAIRS.map(
    (p) => `<a class="pair-link" href="/swap/${p.slug}">
      <span class="pair-link-title">${esc(p.fromTicker)} → ${esc(p.toTicker)}</span>
      <span class="pair-link-sub">${esc(p.fromNetwork)} → ${esc(p.toNetwork)}</span>
    </a>`
  ).join("");

  const bodyHtml = `
    <section class="page-head">
      <div>
        <h1>197-Coin Non-Custodial Cross-Chain Swap Desk</h1>
        <p class="page-lead">Check live SideShift v2 exchange rates, deposit bounds, and network availability across Bitcoin, Ethereum, USDT, USDC, TON, Litecoin, Solana, Base, Arbitrum, and 197 coins with zero account signup.</p>
      </div>
      <div class="head-meta">
        <span class="tag live"><span class="dot"></span>Live SideShift v2 API</span>
        <span class="tag">Zero Custody</span>
      </div>
    </section>

    ${renderSwapDesk({ from: "btc-bitcoin", to: "usdt-ethereum", amount: "0.1", affiliateConfigured })}

    <section class="section-block">
      <div class="section-bar">
        <h2 class="section-title">Curated Global Swap Corridors (${SWAP_PAIRS.length})</h2>
        <span class="field-hint">Dedicated live-rate landing pages</span>
      </div>
      <div class="pair-grid">${pairCards}</div>
    </section>

    ${renderEcosystemStrip()}
  `;

  return renderShell({ pathname: "/swap", baseUrl, bodyHtml, bootData: { affiliateConfigured } });
}

function renderSwapPairPage({ baseUrl, pair, affiliateConfigured }) {
  const related = SWAP_PAIRS.filter((p) => p.slug !== pair.slug).slice(0, 8);
  const bodyHtml = `
    <section class="page-head">
      <div>
        <h1>Swap ${esc(pair.fromTicker)} (${esc(pair.fromNetwork)}) to ${esc(pair.toTicker)} (${esc(pair.toNetwork)})</h1>
        <p class="page-lead">${esc(pair.summary)}</p>
      </div>
      <div class="head-meta">
        <a class="btn btn-sm" href="/swap">← All ${SWAP_PAIRS.length} Corridors</a>
        <span class="tag live"><span class="dot"></span>Non-Custodial</span>
      </div>
    </section>

    ${renderSwapDesk({ from: pair.from, to: pair.to, amount: pair.defaultAmount, affiliateConfigured })}

    <div class="grid-2 section-block">
      <div class="panel">
        <div class="panel-header"><h2>How Non-Custodial Settlement Works</h2></div>
        <p class="field-hint" style="margin:0 0 10px;color:var(--ink-secondary)">1. Inspect the live SideShift v2 exchange rate, minimum deposit, and maximum single-shift limit above.</p>
        <p class="field-hint" style="margin:0 0 10px;color:var(--ink-secondary)">2. Provide your self-custody ${esc(pair.toTicker)} destination address on ${esc(pair.toNetwork)} (plus an optional ${esc(pair.fromNetwork)} refund address).</p>
        <p class="field-hint" style="margin:0;color:var(--ink-secondary)">3. Send ${esc(pair.fromTicker)} from your wallet directly to the unique deposit address; SideShift settles ${esc(pair.toTicker)} on-chain once confirmed.</p>
      </div>
      <div class="panel">
        <div class="panel-header"><h2>Transparent Fee & Custody Disclosure</h2></div>
        <p class="field-hint" style="margin:0 0 10px;color:var(--ink-secondary)">MoniTools never takes custody of funds, never stores private keys, and never requires accounts or KYC.</p>
        <p class="field-hint" style="margin:0;color:var(--ink-secondary)">Quoted rates come directly from SideShift v2 and already include SideShift's settlement spread (and 0.5% affiliate fee when affiliate execution is enabled). Always verify network match (${esc(pair.fromNetwork)} → ${esc(pair.toNetwork)}) before transferring.</p>
      </div>
    </div>

    <section class="section-block">
      <div class="section-bar">
        <h2 class="section-title">More Cross-Chain Corridors</h2>
        <a class="field-hint" href="/swap">Full directory →</a>
      </div>
      <div class="pair-grid">
        ${related
          .map(
            (p) => `<a class="pair-link" href="/swap/${p.slug}">
              <span class="pair-link-title">${esc(p.fromTicker)} → ${esc(p.toTicker)}</span>
              <span class="pair-link-sub">${esc(p.fromNetwork)} → ${esc(p.toNetwork)}</span>
            </a>`
          )
          .join("")}
      </div>
    </section>
  `;

  return renderShell({
    pathname: `/swap/${pair.slug}`,
    baseUrl,
    swapPair: pair,
    bodyHtml,
    bootData: { affiliateConfigured, pairSlug: pair.slug }
  });
}

function renderTmaPage({ baseUrl, affiliateConfigured, adsgramBlockId }) {
  const adsgramMarkup = adsgramBlockId
    ? `<div class="panel" style="margin-top:14px">
        <div class="btn-row" style="justify-content:space-between">
          <div>
            <div style="font-size:13px;font-weight:600">Support Free Tools</div>
            <div id="tma-adsgram-status" class="field-hint">Optional short sponsor message via Adsgram (TON).</div>
          </div>
          <button type="button" id="tma-adsgram-btn" class="btn btn-sm">Watch Sponsor</button>
        </div>
      </div>`
    : "";

  const bodyHtml = `
    <div class="tab-bar" role="tablist" data-tab-group="tma">
      <button type="button" class="tab-btn active" role="tab" aria-selected="true" data-tab="swap">Swap</button>
      <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab="poly">Polymarket</button>
      <button type="button" class="tab-btn" role="tab" aria-selected="false" data-tab="llm">LLM Cost</button>
    </div>

    <div class="tab-panel active" data-tab-panel="tma" data-panel="swap">
      ${renderSwapDesk({ from: "btc-bitcoin", to: "usdt-ton", amount: "0.05", affiliateConfigured, compact: true })}
    </div>

    <div class="tab-panel" data-tab-panel="tma" data-panel="poly">
      <div class="panel" data-tool="polymarket-calc">
        <div class="panel-header">
          <h2>Polymarket EV & Kelly</h2>
          <a class="tag amber" href="https://sharp.monis.dpdns.org" target="_blank" rel="noopener noreferrer">Sharp →</a>
        </div>
        <div class="field-grid">
          <div class="field"><label for="pm-price">Share Price ($)</label><input id="pm-price" type="number" step="0.01" min="0.01" max="0.99" value="0.55"></div>
          <div class="field"><label for="pm-prob">True Prob (%)</label><input id="pm-prob" type="number" step="0.5" min="0" max="100" value="64"></div>
          <div class="field"><label for="pm-stake">Stake ($)</label><input id="pm-stake" type="number" step="10" min="0" value="100"></div>
          <div class="field"><label for="pm-bankroll">Bankroll ($)</label><input id="pm-bankroll" type="number" step="100" min="0" value="1000"></div>
        </div>
        <input id="pm-fee" type="hidden" value="0">
        <div id="pm-out-strip" class="stat-strip"></div>
        <div id="pm-ev-banner" class="status-banner">—</div>
      </div>
    </div>

    <div class="tab-panel" data-tab-panel="tma" data-panel="llm">
      <div class="panel" data-tool="llm-cost">
        <div class="panel-header"><h2>LLM API Cost</h2></div>
        <div class="field-grid">
          <div class="field"><label for="llm-in">Input Tokens</label><input id="llm-in" type="number" min="0" step="100" value="2000"></div>
          <div class="field"><label for="llm-out">Output Tokens</label><input id="llm-out" type="number" min="0" step="50" value="600"></div>
          <div class="field"><label for="llm-req">Reqs / Day</label><input id="llm-req" type="number" min="0" step="100" value="500"></div>
          <div class="field">
            <label for="llm-focus">Model</label>
            <select id="llm-focus">
              ${LLM_MODELS.map((m) => `<option value="${esc(m.id)}"${m.id === "gpt-4.1-mini" ? " selected" : ""}>${esc(m.name)}</option>`).join("")}
            </select>
          </div>
        </div>
        <input id="llm-cache" type="hidden" value="0">
        <div class="stat-strip">
          <div class="stat-cell"><div class="stat-label">Per Request</div><div id="llm-kpi-req" class="stat-val">—</div></div>
          <div class="stat-cell"><div class="stat-label">Monthly</div><div id="llm-kpi-month" class="stat-val amber">—</div></div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Model</th><th class="num">In/Cache/Out</th><th class="num">Req</th><th class="num">Day</th><th class="num">Month</th><th class="num">Year</th></tr></thead>
            <tbody id="llm-tbody"></tbody>
          </table>
        </div>
      </div>
    </div>

    ${adsgramMarkup}
  `;

  return renderShell({
    pathname: "/tma",
    baseUrl,
    bodyHtml,
    tma: true,
    adsgramBlockId,
    bootData: {
      affiliateConfigured,
      adsgramBlockId: adsgramBlockId || "",
      llmModels: LLM_MODELS
    }
  });
}

function renderNotFoundPage({ baseUrl, pathname }) {
  const bodyHtml = `
    <section class="page-head">
      <div>
        <h1>Route Not Found</h1>
        <p class="page-lead">No utility or swap corridor matches <span class="mono">${esc(pathname)}</span>.</p>
      </div>
      <div class="head-meta">
        <a class="btn btn-primary" href="/">Return to MoniTools Hub</a>
      </div>
    </section>
  `;
  return renderShell({ pathname, baseUrl, bodyHtml });
}

const SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()"
};

function htmlResponse(html, status = 200, extraHeaders = {}) {
  return new Response(html, {
    status,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=60, s-maxage=300",
      ...SECURITY_HEADERS,
      ...extraHeaders
    }
  });
}

function jsonResponse(obj, status = 200, cacheControl = "no-store") {
  return new Response(JSON.stringify(obj, null, 2), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": cacheControl,
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": "Content-Type",
      ...SECURITY_HEADERS
    }
  });
}

function textResponse(body, contentType = "text/plain; charset=utf-8", status = 200) {
  return new Response(body, {
    status,
    headers: {
      "content-type": contentType,
      "cache-control": "public, max-age=300",
      ...SECURITY_HEADERS
    }
  });
}

export async function fetch(request, env = {}, ctx = {}) {
  const url = new URL(request.url);
  let pathname = url.pathname;
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "access-control-allow-origin": "*",
        "access-control-allow-methods": "GET, POST, OPTIONS",
        "access-control-allow-headers": "Content-Type",
        "access-control-max-age": "86400"
      }
    });
  }

  const baseUrl = normalizeBaseUrl(env);
  const affiliateStatus = getAffiliateStatus(env);
  const affiliateConfigured = Boolean(String(env?.SIDESHIFT_AFFILIATE_ID || "").trim());
  const adsgramBlockId = String(env?.ADSGRAM_BLOCK_ID || "").trim();
  const adsgramConfigured = Boolean(adsgramBlockId);
  const fetchImpl = env?.__fetch || globalThis.fetch;

  // --- Discovery & SEO endpoints ---
  if (pathname === "/sitemap.xml") {
    return textResponse(buildSitemapXml(baseUrl), "application/xml; charset=utf-8");
  }
  if (pathname === "/robots.txt") {
    return textResponse(buildRobotsTxt(baseUrl), "text/plain; charset=utf-8");
  }
  if (pathname === "/e4c9a17b3f5248d0a6e18c4b9d20f73a.txt") {
    return textResponse("e4c9a17b3f5248d0a6e18c4b9d20f73a", "text/plain; charset=utf-8");
  }
  if (pathname === "/llms.txt") {
    return textResponse(buildLlmsTxt(baseUrl), "text/markdown; charset=utf-8");
  }

  // --- JSON API endpoints ---
  if (pathname === "/api/health") {
    return jsonResponse({
      ok: true,
      name: APP_NAME,
      version: APP_VERSION,
      toolsCount: TOOLS.length,
      swapPairsCount: SWAP_PAIRS.length,
      affiliateConfigured,
      authMode: affiliateStatus.authMode,
      relayFallbackEnabled: affiliateStatus.relayFallbackEnabled,
      adsgramConfigured,
      upstream: "sideshift-v2+relay",
      timestamp: new Date().toISOString()
    });
  }

  if (pathname === "/api/affiliate-status") {
    if (request.method !== "GET") {
      return jsonResponse({ ok: false, code: "METHOD_NOT_ALLOWED", message: "Use GET /api/affiliate-status" }, 405);
    }
    return jsonResponse(affiliateStatus, 200, "no-store");
  }

  if (pathname === "/api/relay-quote") {
    if (request.method !== "POST" && request.method !== "GET") {
      return jsonResponse(
        { ok: false, code: "METHOD_NOT_ALLOWED", message: "Use POST or GET /api/relay-quote" },
        405
      );
    }
    let input = {};
    if (request.method === "POST") {
      try {
        input = await request.json();
      } catch {
        return jsonResponse({ ok: false, code: "INVALID_JSON", message: "Request body must be valid JSON." }, 400);
      }
    } else {
      input = {
        originChainId: url.searchParams.get("originChainId"),
        destinationChainId: url.searchParams.get("destinationChainId"),
        originCurrency: url.searchParams.get("originCurrency"),
        destinationCurrency: url.searchParams.get("destinationCurrency"),
        amount: url.searchParams.get("amount"),
        user: url.searchParams.get("user") || "",
        recipient: url.searchParams.get("recipient") || "",
        tradeType: url.searchParams.get("tradeType") || "EXACT_INPUT"
      };
    }
    const result = await fetchRelayQuote(input, env, fetchImpl);
    return jsonResponse(result, result.status || 500, "no-store");
  }

  if (pathname === "/api/pair") {
    if (request.method !== "GET") {
      return jsonResponse({ ok: false, code: "METHOD_NOT_ALLOWED", message: "Use GET /api/pair?from=...&to=..." }, 405);
    }
    const from = url.searchParams.get("from") || "btc-bitcoin";
    const to = url.searchParams.get("to") || "usdt-ethereum";
    const result = await fetchSideShiftPair(from, to, env, fetchImpl);
    const cacheHdr = result.ok ? "public, max-age=30" : "no-store";
    return jsonResponse(result, result.status || 200, cacheHdr);
  }

  if (pathname === "/api/coins") {
    if (request.method !== "GET") {
      return jsonResponse({ ok: false, code: "METHOD_NOT_ALLOWED", message: "Use GET /api/coins" }, 405);
    }
    const result = await fetchSideShiftCoins(env, fetchImpl);
    const cacheHdr = result.ok ? "public, max-age=300" : "no-store";
    return jsonResponse(result, result.status || 200, cacheHdr);
  }

  if (pathname === "/api/shift") {
    if (request.method !== "POST") {
      return jsonResponse({ ok: false, code: "METHOD_NOT_ALLOWED", message: "Use POST /api/shift with JSON body." }, 405);
    }
    let body = {};
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ ok: false, code: "INVALID_JSON", message: "Request body must be valid JSON." }, 400);
    }
    const result = await createSideShiftOrder(body, request, env, fetchImpl);
    return jsonResponse(result, result.status || 500, "no-store");
  }

  // --- HTML UI Routes ---
  if (request.method !== "GET" && request.method !== "HEAD") {
    return textResponse("Method Not Allowed", "text/plain; charset=utf-8", 405);
  }

  if (pathname === "/") {
    return htmlResponse(renderHomePage({ baseUrl, affiliateConfigured }));
  }
  if (pathname === "/llm-cost") {
    return htmlResponse(renderLlmCostPage({ baseUrl }));
  }
  if (pathname === "/evm-decoder") {
    return htmlResponse(renderEvmDecoderPage({ baseUrl }));
  }
  if (pathname === "/polymarket-calc") {
    return htmlResponse(renderPolymarketCalcPage({ baseUrl }));
  }
  if (pathname === "/dev-utils") {
    return htmlResponse(renderDevUtilsPage({ baseUrl }));
  }
  if (pathname === "/cron-regex") {
    return htmlResponse(renderCronRegexPage({ baseUrl }));
  }
  if (pathname === "/swap") {
    return htmlResponse(renderSwapIndexPage({ baseUrl, affiliateConfigured }));
  }
  if (pathname.startsWith("/swap/")) {
    const slug = pathname.slice("/swap/".length).toLowerCase();
    const pair = SWAP_PAIR_MAP[slug];
    if (!pair) {
      return htmlResponse(renderNotFoundPage({ baseUrl, pathname }), 404);
    }
    return htmlResponse(renderSwapPairPage({ baseUrl, pair, affiliateConfigured }));
  }
  if (pathname === "/tma") {
    return htmlResponse(
      renderTmaPage({ baseUrl, affiliateConfigured, adsgramBlockId }),
      200,
      { "x-frame-options": "ALLOWALL" }
    );
  }

  return htmlResponse(renderNotFoundPage({ baseUrl, pathname }), 404);
}

export default { fetch };

