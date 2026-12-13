import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import worker from "../dist/worker.mjs";
import { LLM_MODELS, SWAP_PAIRS, TOOLS, USER_AGENT } from "../src/config.mjs";
import {
  analyzeCalldata,
  base64DecodeUtf8,
  base64EncodeUtf8,
  calculateLlmCosts,
  calculateMultiOutcomeArb,
  calculatePolymarket,
  computeSelector,
  convertEvmUnits,
  convertTimestamp,
  decodeJwtLocal,
  estimateTokens,
  explainAndScheduleCron,
  formatJsonLocal,
  hexDecodeUtf8,
  hexEncodeUtf8,
  keccak256Hex,
  testRegexLocal
} from "../src/calculators.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// --- 1. Bundle integrity & zero-dependency verification ---
test("dist/worker.mjs is zero-dependency ESM and exports fetch", async () => {
  const [bundle, manifestRaw] = await Promise.all([
    readFile(join(root, "dist/worker.mjs"), "utf8"),
    readFile(join(root, "dist/manifest.json"), "utf8")
  ]);
  const manifest = JSON.parse(manifestRaw);
  assert.equal(manifest.exportsFetch, true);
  assert.equal(manifest.zeroRuntimeDependencies, true);
  assert.ok(manifest.bytes > 10000, "bundle should be non-trivial");
  assert.ok(!/^\s*import\s/m.test(bundle), "must not contain import statements");
  assert.ok(!/\brequire\s*\(/.test(bundle), "must not contain require()");
  assert.ok(!/\bnode:[a-z]+/.test(bundle), "must not contain node:* imports");
  assert.ok(!/\bprocess\./.test(bundle), "must not contain process.*");
  assert.equal(typeof worker.fetch, "function");
});

// --- 2. Pure Calculator Unit Tests ---
test("LLM token estimator & cost matrix with cache and batch discounts", () => {
  const est = estimateTokens("Hello world! Analyze these quarterly metrics: {revenue: 42000}.");
  assert.ok(est.tokens >= 10 && est.tokens <= 30);
  assert.equal(estimateTokens("").tokens, 0);

  const baseRows = calculateLlmCosts({
    inputTokens: 1_000_000,
    outputTokens: 1_000_000,
    requestsPerDay: 1,
    cacheHitPct: 0,
    batchMode: false,
    models: LLM_MODELS
  });
  const sonnetBase = baseRows.find((r) => r.id === "claude-sonnet-4");
  assert.ok(Math.abs(sonnetBase.perRequest - 18.0) < 1e-9, "Sonnet 4: $3 in + $15 out = $18");

  const cachedBatchRows = calculateLlmCosts({
    inputTokens: 1_000_000,
    outputTokens: 1_000_000,
    requestsPerDay: 1,
    cacheHitPct: 50,
    batchMode: true,
    models: LLM_MODELS
  });
  const sonnetOpt = cachedBatchRows.find((r) => r.id === "claude-sonnet-4");
  // Uncached in: 0.5*3*0.5=0.75; cached in: 0.5*0.3*0.5=0.075; out: 15*0.5=7.5 -> 8.325
  assert.ok(Math.abs(sonnetOpt.perRequest - 8.325) < 1e-9);
  assert.equal(sonnetOpt.batchApplied, true);
  assert.ok(cachedBatchRows[0].monthly <= cachedBatchRows[cachedBatchRows.length - 1].monthly);
});

test("Pure-JS Ethereum Keccak-256 matches canonical Ethereum test vectors", () => {
  assert.equal(
    keccak256Hex(""),
    "c5d2460186f7233c927e7db2dcc703c0e500b653ca82273b7bfad8045d85a470"
  );
  assert.equal(computeSelector("transfer(address,uint256)").selector, "0xa9059cbb");
  assert.equal(computeSelector("approve(address, uint256)").selector, "0x095ea7b3");
  assert.equal(computeSelector("balanceOf(address)").selector, "0x70a08231");
  assert.equal(
    computeSelector("swapExactTokensForTokens(uint256,uint256,address[],address,uint256)").selector,
    "0x38ed1739"
  );
  assert.equal(
    computeSelector("Transfer(address,address,uint256)").hash,
    "0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef"
  );
});

test("EVM BigInt unit conversion & calldata analyzer", () => {
  const u = convertEvmUnits("1.000000000000000001", "eth");
  assert.equal(u.wei, "1000000000000000001");
  assert.equal(u.gwei, "1000000000.000000001");
  assert.equal(convertEvmUnits("25", "gwei").wei, "25000000000");
  assert.throws(() => convertEvmUnits("-5", "eth"));

  const cd = "0xa9059cbb000000000000000000000000d8da6bf26964af9d7eed9e03e53415d37aa960450000000000000000000000000000000000000000000000000de0b6b3a7640000";
  const info = analyzeCalldata(cd, {
    gasPriceGwei: 10,
    nativeUsd: 3000,
    extraGas: 44000,
    selectorRegistry: { a9059cbb: "transfer(address,uint256)" }
  });
  assert.equal(info.selector, "0xa9059cbb");
  assert.equal(info.matchedSignature, "transfer(address,uint256)");
  assert.equal(info.byteLength, 68);
  assert.equal(info.words.length, 2);
  assert.equal(info.words[0].addressGuess, "0xd8da6bf26964af9d7eed9e03e53415d37aa96045");
  assert.equal(info.words[1].uint, "1000000000000000000");
  assert.equal(info.intrinsicGas, 21000 + info.zeroBytes * 4 + info.nonZeroBytes * 16);
});

test("Polymarket EV, Kelly Criterion, and multi-outcome Dutch-book arbitrage", () => {
  const pm = calculatePolymarket({ price: 0.5, trueProbPct: 60, stakeUsd: 100, bankrollUsd: 1000, feeBps: 0 });
  assert.equal(pm.impliedProbPct, 50);
  assert.equal(pm.decimalOdds, 2);
  assert.ok(Math.abs(pm.evUsd - 20) < 1e-9, "EV at 0.50 price and 60% prob on $100 stake is +$20");
  assert.ok(Math.abs(pm.fullKellyPct - 20) < 1e-9, "Full Kelly = (1*0.6 - 0.4)/1 = 20%");
  assert.ok(Math.abs(pm.halfKellyUsd - 100) < 1e-9);

  const arb = calculateMultiOutcomeArb(
    [
      { label: "Yes", price: 0.46 },
      { label: "No", price: 0.50 }
    ],
    1000
  );
  assert.equal(arb.isArb, true);
  assert.ok(arb.guaranteedProfit > 41 && arb.guaranteedProfit < 42);

  const vig = calculateMultiOutcomeArb(
    [
      { label: "Yes", price: 0.53 },
      { label: "No", price: 0.52 }
    ],
    1000
  );
  assert.equal(vig.isArb, false);
  assert.ok(vig.overroundPct > 4.9);
});

test("Local dev utils: JWT, JSON, UTF-8 Base64/Hex, Timestamp", () => {
  const jwt = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTEiLCJleHAiOjE4OTM0NTYwMDB9.sig";
  const decoded = decodeJwtLocal(jwt, 1700000000);
  assert.equal(decoded.header.alg, "HS256");
  assert.equal(decoded.payload.sub, "user-1");
  assert.equal(decoded.claims.expired, false);

  const sorted = formatJsonLocal('{"b":1,"a":2}', "sort");
  assert.equal(sorted.output, '{\n  "a": 2,\n  "b": 1\n}');
  assert.equal(formatJsonLocal('{"b": 1, "a": 2}', "minify").output, '{"b":1,"a":2}');

  const utf8Sample = "MoniTools — BTC/ETH/TON Ω";
  assert.equal(base64DecodeUtf8(base64EncodeUtf8(utf8Sample)), utf8Sample);
  assert.equal(hexDecodeUtf8(hexEncodeUtf8(utf8Sample)), utf8Sample);

  const ts = convertTimestamp("1797168000");
  assert.equal(ts.unixSeconds, 1797168000);
  assert.equal(ts.unixMillis, 1797168000000);
  assert.ok(ts.isoUtc.endsWith("Z"));
});

test("Cron explainer + exact next 10 UTC runs & Regex tester", () => {
  const from = new Date("2026-12-13T12:00:00.000Z"); // Sunday
  const res = explainAndScheduleCron("0 9 * * 1-5", from, 10);
  assert.equal(res.nextRuns.length, 10);
  assert.equal(res.nextRuns[0], "2026-12-14T09:00:00.000Z"); // Monday
  assert.equal(res.nextRuns[5], "2026-12-21T09:00:00.000Z"); // Skips Sat/Sun
  assert.throws(() => explainAndScheduleCron("* * *", from));

  const rx = testRegexLocal("(0x[a-f0-9]{4})", "gi", "a=0xABCD b=0x1234", "[$1]");
  assert.equal(rx.matches.length, 2);
  assert.equal(rx.matches[0].groups[0], "0xABCD");
  assert.equal(rx.replaced, "a=[0xABCD] b=[0x1234]");
});

// --- 3. Built Worker Route, SEO, Discovery & API Guard Tests ---
test("All core routes and all 22 /swap/<slug> pages return 200 with unique SEO + JSON-LD", async () => {
  const staticPaths = [
    "/",
    "/llm-cost",
    "/evm-decoder",
    "/polymarket-calc",
    "/dev-utils",
    "/cron-regex",
    "/swap",
    "/tma"
  ];
  const allPaths = [...staticPaths, ...SWAP_PAIRS.map((p) => `/swap/${p.slug}`)];
  const titles = new Set();

  for (const p of allPaths) {
    const res = await worker.fetch(new Request(`https://tools.monis.dpdns.org${p}`), {});
    assert.equal(res.status, 200, `Expected 200 for ${p}`);
    const html = await res.text();
    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    assert.ok(titleMatch, `Missing <title> on ${p}`);
    assert.ok(!titles.has(titleMatch[1]), `Duplicate <title> on ${p}: ${titleMatch[1]}`);
    titles.add(titleMatch[1]);
    assert.ok(html.includes(`<link rel="canonical" href="https://tools.monis.dpdns.org${p}">`), `Missing canonical on ${p}`);
    assert.ok(html.includes('name="description"'), `Missing meta description on ${p}`);
    assert.ok(html.includes('property="og:title"'), `Missing og:title on ${p}`);
    assert.ok(html.includes('"@type":"WebApplication"'), `Missing JSON-LD WebApplication on ${p}`);
  }
  assert.equal(allPaths.length, 30);
});

test("TMA renders zero Adsgram markup when unset and activates cleanly when ADSGRAM_BLOCK_ID is set", async () => {
  const resOff = await worker.fetch(new Request("https://tools.monis.dpdns.org/tma"), {});
  const htmlOff = await resOff.text();
  assert.ok(!htmlOff.includes("sad.adsgram.ai"), "Must not load Adsgram SDK when unset");
  assert.ok(!htmlOff.includes('id="tma-adsgram-btn"'), "Must not show ad placeholder when unset");
  assert.ok(!htmlOff.includes("Watch Sponsor"), "Must not render sponsor CTA when unset");

  const resOn = await worker.fetch(
    new Request("https://tools.monis.dpdns.org/tma"),
    { ADSGRAM_BLOCK_ID: "block-999" }
  );
  const htmlOn = await resOn.text();
  assert.ok(htmlOn.includes("sad.adsgram.ai/js/sad.min.js"), "Should load Adsgram SDK when configured");
  assert.ok(htmlOn.includes('id="tma-adsgram-btn"'), "Should render clean opt-in sponsor control when configured");
  assert.ok(htmlOn.includes("Watch Sponsor"), "Should render sponsor CTA when configured");
});

test("sitemap.xml, robots.txt, llms.txt, /api/health, and 404 handling", async () => {
  const smRes = await worker.fetch(new Request("https://tools.monis.dpdns.org/sitemap.xml"), {});
  assert.equal(smRes.status, 200);
  const sm = await smRes.text();
  const urlCount = (sm.match(/<url>/g) || []).length;
  assert.ok(urlCount >= 28, `Expected >=28 URLs in sitemap.xml, got ${urlCount}`);
  assert.ok(sm.includes("https://tools.monis.dpdns.org/swap/btc-to-usdt"));
  assert.ok(sm.includes("https://tools.monis.dpdns.org/llm-cost"));

  const rbRes = await worker.fetch(new Request("https://tools.monis.dpdns.org/robots.txt"), {});
  assert.equal(rbRes.status, 200);
  assert.ok((await rbRes.text()).includes("Sitemap: https://tools.monis.dpdns.org/sitemap.xml"));

  const llmsRes = await worker.fetch(new Request("https://tools.monis.dpdns.org/llms.txt"), {});
  assert.equal(llmsRes.status, 200);
  const llms = await llmsRes.text();
  assert.ok(llms.includes("https://sharp.monis.dpdns.org"));
  assert.ok(llms.includes("https://route.monis.dpdns.org"));

  const healthRes = await worker.fetch(new Request("https://tools.monis.dpdns.org/api/health"), {});
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.ok, true);
  assert.equal(health.toolsCount, TOOLS.length);
  assert.equal(health.swapPairsCount, SWAP_PAIRS.length);
  assert.equal(health.affiliateConfigured, false);
  assert.equal(health.adsgramConfigured, false);

  const nf = await worker.fetch(new Request("https://tools.monis.dpdns.org/swap/not-a-real-pair"), {});
  assert.equal(nf.status, 404);
});

test("POST /api/shift fails closed with 503 AFFILIATE_NOT_CONFIGURED when env var missing, and passes affiliateId + x-user-ip when set", async () => {
  const req1 = new Request("https://tools.monis.dpdns.org/api/shift", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      depositCoin: "BTC",
      depositNetwork: "bitcoin",
      settleCoin: "USDT",
      settleNetwork: "ethereum",
      settleAddress: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045"
    })
  });
  const res1 = await worker.fetch(req1, {});
  assert.equal(res1.status, 503);
  const body1 = await res1.json();
  assert.equal(body1.ok, false);
  assert.equal(body1.code, "AFFILIATE_NOT_CONFIGURED");

  // Configured path with mocked upstream fetch (verifying exact SideShift v2 headers & body)
  let captured = null;
  const mockFetch = async (url, init) => {
    captured = { url, headers: init.headers, body: JSON.parse(init.body) };
    return new Response(
      JSON.stringify({ id: "mock-shift-id", depositAddress: "bc1qexampleaddress" }),
      { status: 201, headers: { "content-type": "application/json" } }
    );
  };
  const req2 = new Request("https://tools.monis.dpdns.org/api/shift", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "CF-Connecting-IP": "203.0.113.42"
    },
    body: JSON.stringify({
      depositCoin: "BTC",
      depositNetwork: "bitcoin",
      settleCoin: "USDT",
      settleNetwork: "ethereum",
      settleAddress: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045",
      type: "variable"
    })
  });
  const res2 = await worker.fetch(req2, {
    SIDESHIFT_AFFILIATE_ID: "aff_test_123",
    __fetch: mockFetch
  });
  assert.equal(res2.status, 201);
  assert.equal(captured.url, "https://sideshift.ai/api/v2/shifts/variable");
  assert.equal(captured.headers["User-Agent"], USER_AGENT);
  assert.equal(captured.headers["x-user-ip"], "203.0.113.42");
  assert.equal(captured.body.affiliateId, "aff_test_123");
});

test("GET /api/pair validates bad inputs and returns live SideShift v2 quote for btc-bitcoin -> usdt-ethereum", async () => {
  const badRes = await worker.fetch(
    new Request("https://tools.monis.dpdns.org/api/pair?from=../etc&to=usdt-ethereum"),
    {}
  );
  assert.equal(badRes.status, 400);

  const liveRes1 = await worker.fetch(
    new Request("https://tools.monis.dpdns.org/api/pair?from=btc-bitcoin&to=usdt-ethereum"),
    {}
  );
  assert.equal(liveRes1.status, 200);
  const live1 = await liveRes1.json();
  assert.equal(live1.ok, true);
  assert.equal(live1.quote.depositCoin, "BTC");
  assert.equal(live1.quote.settleCoin, "USDT");
  assert.equal(live1.quote.depositNetwork, "bitcoin");
  assert.equal(live1.quote.settleNetwork, "ethereum");
  assert.ok(Number(live1.quote.rate) > 1000, `Expected positive BTC/USDT rate, got ${live1.quote.rate}`);
  assert.ok(Number(live1.quote.min) > 0);
  assert.ok(Number(live1.quote.max) > Number(live1.quote.min));

  // Second call within 30s should hit in-memory TTL cache
  const liveRes2 = await worker.fetch(
    new Request("https://tools.monis.dpdns.org/api/pair?from=btc-bitcoin&to=usdt-ethereum"),
    {}
  );
  const live2 = await liveRes2.json();
  assert.equal(live2.ok, true);
  assert.equal(live2.cached, true);
});
