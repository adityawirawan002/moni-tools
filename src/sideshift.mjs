import { SIDESHIFT_API_BASE, USER_AGENT } from "./config.mjs";

const PAIR_SEGMENT_RE = /^[a-z0-9]{1,20}-[a-z0-9]{2,24}$/i;
const COIN_TOKEN_RE = /^[a-z0-9]{1,20}$/i;
const NETWORK_TOKEN_RE = /^[a-z0-9]{2,24}$/i;
const HEX_64_RE = /^[0-9a-f]{64}$/i;
const ED25519_PKCS8_PREFIX_HEX = "302e020100300506032b657004220420";

const pairCache = new Map();
let coinsCache = { data: null, expiresAt: 0 };

export function isValidPairSegment(seg) {
  return typeof seg === "string" && PAIR_SEGMENT_RE.test(seg.trim());
}

export function hexToBytes(hex) {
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

export function bytesToHex(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let out = "";
  for (let i = 0; i < arr.length; i++) {
    out += arr[i].toString(16).padStart(2, "0");
  }
  return out;
}

export function concatBytes(a, b) {
  const out = new Uint8Array(a.length + b.length);
  out.set(a, 0);
  out.set(b, a.length);
  return out;
}

export async function importEd25519PrivateKey(secretKeyHex) {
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

export async function signSideShiftRequest({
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

export function getAffiliateStatus(env = {}) {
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

export async function fetchSideShiftPair(fromRaw, toRaw, env = {}, fetchImpl = globalThis.fetch) {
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

export async function fetchSideShiftCoins(env = {}, fetchImpl = globalThis.fetch) {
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

export async function createSideShiftOrder(body, request, env = {}, fetchImpl = globalThis.fetch) {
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

export function clearSideShiftCaches() {
  pairCache.clear();
  coinsCache = { data: null, expiresAt: 0 };
}
