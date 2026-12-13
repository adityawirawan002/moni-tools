import {
  APP_NAME,
  ECOSYSTEM_LINKS,
  EVM_CHAINS,
  EVM_SELECTORS,
  LLM_MODELS,
  RELAY_ASSETS,
  SWAP_PAIRS,
  TOOLS
} from "./config.mjs";
import { buildJsonLd, buildRouteMeta } from "./seo.mjs";

const STYLE_CSS = "__STYLE_CSS__";
const CLIENT_JS = "__CLIENT_JS__";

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

export function renderHomePage({ baseUrl, affiliateConfigured }) {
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

export function renderLlmCostPage({ baseUrl }) {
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

export function renderEvmDecoderPage({ baseUrl }) {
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

export function renderPolymarketCalcPage({ baseUrl }) {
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

export function renderDevUtilsPage({ baseUrl }) {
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

export function renderCronRegexPage({ baseUrl }) {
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

export function renderSwapIndexPage({ baseUrl, affiliateConfigured }) {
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

export function renderSwapPairPage({ baseUrl, pair, affiliateConfigured }) {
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

export function renderTmaPage({ baseUrl, affiliateConfigured, adsgramBlockId }) {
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

export function renderNotFoundPage({ baseUrl, pathname }) {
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
