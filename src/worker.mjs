import { APP_NAME, APP_VERSION, SWAP_PAIR_MAP, SWAP_PAIRS, TOOLS } from "./config.mjs";
import {
  createSideShiftOrder,
  fetchSideShiftCoins,
  fetchSideShiftPair,
  getAffiliateStatus
} from "./sideshift.mjs";
import { fetchRelayQuote } from "./relay.mjs";
import { buildLlmsTxt, buildRobotsTxt, buildSitemapXml, normalizeBaseUrl } from "./seo.mjs";
import {
  renderCronRegexPage,
  renderDevUtilsPage,
  renderEvmDecoderPage,
  renderHomePage,
  renderLlmCostPage,
  renderNotFoundPage,
  renderPolymarketCalcPage,
  renderSwapIndexPage,
  renderSwapPairPage,
  renderTmaPage
} from "./render.mjs";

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
