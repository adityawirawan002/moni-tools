# MoniTools (`https://tools.monis.dpdns.org`)

Global, non-Solana mainstream developer, AI, and multi-chain crypto utility workbench with live 197-coin non-custodial SideShift v2 swap quotes and Telegram Mini App (`/tma`) mode. Built as a single-file, deterministic, zero-runtime-dependency Cloudflare Worker.

## Routes
- `GET /` — Precision tool directory + live `BTC -> USDT` SideShift v2 quote desk + companion links to `Sharp` and `AgentRoute`
- `GET /llm-cost` — Local prompt token estimator + 15-model pricing matrix (OpenAI, Anthropic, Google Gemini, DeepSeek, Llama) with cache/batch discounts and shareable query params
- `GET /evm-decoder` — Exact BigInt Wei/Gwei/ETH converter, pure-JS Ethereum Keccak-256 4-byte selector hasher, calldata ABI decoder, and 6-chain gas calculator
- `GET /polymarket-calc` — Implied probability, American/Decimal odds, EV, Kelly Criterion, and multi-outcome Dutch-book arbitrage calculator
- `GET /dev-utils` — 100% browser-local JWT decoder, JSON formatter/minifier/sorter, UTF-8 Base64/Hex codec, and Unix timestamp converter
- `GET /cron-regex` — 5-field cron explainer with exact next 10 UTC run times and live JavaScript RegExp tester
- `GET /swap` & `GET /swap/<slug>` — 22 curated SEO cross-chain swap corridors (`btc-to-usdt`, `eth-to-usdc`, `xmr-to-btc`, `ton-to-usdt`, `btc-to-eth`, `ltc-to-usdt`, `sol-to-btc`, `usdt-to-btc`, etc.)
- `GET /tma` — Compact Telegram Mini App view (Swap + Polymarket Calc + LLM Cost) with optional `ADSGRAM_BLOCK_ID` hook

## API & Discovery
- `GET /api/health` — Version, tool counts, affiliate & Adsgram readiness flags
- `GET /api/pair?from=btc-bitcoin&to=usdt-ethereum` — Live SideShift v2 proxy (30s cache, explicit `User-Agent`)
- `GET /api/coins` — Live SideShift v2 197-coin catalog proxy (5m cache)
- `POST /api/shift` — Creates variable/fixed SideShift order when `SIDESHIFT_AFFILIATE_ID` is configured; fails closed with HTTP `503 AFFILIATE_NOT_CONFIGURED` when unset
- `GET /sitemap.xml`, `GET /robots.txt`, `GET /llms.txt`

## Build, Test & Deploy (Commander)
```bash
cd /home/kkali/Pictures/moni/work/passive/moni-tools
npm run build
npm test

# Deploy to Cloudflare Workers (Commander only):
npx wrangler deploy

# Optional monetization activation:
npx wrangler secret put SIDESHIFT_AFFILIATE_ID
npx wrangler secret put SIDESHIFT_SECRET
# Optional Telegram Mini App Adsgram (TON USDT):
# Add ADSGRAM_BLOCK_ID = "<block_id>" under [vars] in wrangler.toml and redeploy
```
