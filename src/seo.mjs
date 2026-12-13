import { APP_NAME, DEFAULT_BASE_URL, ECOSYSTEM_LINKS, SWAP_PAIRS, TOOLS } from "./config.mjs";

export function normalizeBaseUrl(env) {
  const raw = String(env?.PUBLIC_BASE_URL || DEFAULT_BASE_URL).trim();
  return raw.replace(/\/+$/, "");
}

export function buildRouteMeta(pathname, baseUrl, swapPair = null) {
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

export function buildJsonLd(meta) {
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

export function buildSitemapXml(baseUrl) {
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

export function buildRobotsTxt(baseUrl) {
  return `User-agent: *\nAllow: /\nDisallow: /api/shift\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
}

export function buildLlmsTxt(baseUrl) {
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
