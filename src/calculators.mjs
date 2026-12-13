// Pure zero-dependency deterministic calculators shared between Worker tests, SSR, and browser client.

// --- 1. LLM Token & API Cost Calculator ---
export function estimateTokens(text) {
  const str = String(text || "");
  if (!str.trim()) return { chars: 0, words: 0, tokens: 0 };
  const chars = str.length;
  const words = str.trim().split(/\s+/).length;
  const cjkMatches = str.match(/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\uac00-\ud7af]/g);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;
  const symbolMatches = str.match(/[{}[\]();:=<>.,/\\|"'`~!@#$%^&*+-]/g);
  const symbolCount = symbolMatches ? symbolMatches.length : 0;
  const nonCjkChars = Math.max(0, chars - cjkCount);
  const tokens = Math.max(1, Math.round(nonCjkChars / 4 + cjkCount * 0.7 + symbolCount * 0.12));
  return { chars, words, tokens };
}

export function calculateLlmCosts({
  inputTokens = 2000,
  outputTokens = 600,
  requestsPerDay = 1000,
  cacheHitPct = 0,
  batchMode = false,
  models = []
}) {
  const inp = Math.max(0, Number(inputTokens) || 0);
  const out = Math.max(0, Number(outputTokens) || 0);
  const reqs = Math.max(0, Number(requestsPerDay) || 0);
  const cacheRatio = Math.min(1, Math.max(0, (Number(cacheHitPct) || 0) / 100));

  const rows = models.map((m) => {
    const mult = batchMode && m.batchDiscount > 0 ? 1 - m.batchDiscount : 1;
    const uncachedInputCost = ((inp * (1 - cacheRatio)) / 1_000_000) * m.inputPer1M * mult;
    const cachedInputCost = ((inp * cacheRatio) / 1_000_000) * m.cachedPer1M * mult;
    const outputCost = (out / 1_000_000) * m.outputPer1M * mult;
    const perRequest = uncachedInputCost + cachedInputCost + outputCost;
    const daily = perRequest * reqs;
    const monthly = daily * 30;
    const annual = daily * 365;
    const baselinePerReq = (inp / 1_000_000) * m.inputPer1M + (out / 1_000_000) * m.outputPer1M;
    const savingsPct = baselinePerReq > 0 ? ((baselinePerReq - perRequest) / baselinePerReq) * 100 : 0;
    return {
      ...m,
      perRequest,
      daily,
      monthly,
      annual,
      savingsPct,
      batchApplied: Boolean(batchMode && m.batchDiscount > 0)
    };
  });

  rows.sort((a, b) => a.monthly - b.monthly);
  return rows;
}

// --- 2. Pure-JS Ethereum Keccak-256 (Keccak-f[1600], 0x01 pad) ---
const KECCAK_RC = [
  0x0000000000000001n, 0x0000000000008082n, 0x800000000000808an, 0x8000000080008000n,
  0x000000000000808bn, 0x0000000080000001n, 0x8000000080008081n, 0x8000000000008009n,
  0x000000000000008an, 0x0000000000000088n, 0x0000000080008009n, 0x000000008000000an,
  0x000000008000808bn, 0x800000000000008bn, 0x8000000000008089n, 0x8000000000008003n,
  0x8000000000008002n, 0x8000000000000080n, 0x000000000000800an, 0x800000008000000an,
  0x8000000080008081n, 0x8000000000008080n, 0x0000000080000001n, 0x8000000080008008n
];
const KECCAK_ROTC = [
  1, 3, 6, 10, 15, 21, 28, 36, 45, 55, 2, 14,
  27, 41, 56, 8, 25, 43, 62, 18, 39, 61, 20, 44
];
const KECCAK_PILN = [
  10, 7, 11, 17, 18, 3, 5, 16, 8, 21, 24, 4,
  15, 23, 19, 13, 12, 2, 20, 14, 22, 9, 6, 1
];
const MASK64 = 0xffffffffffffffffn;

function rotl64(x, n) {
  const shift = BigInt(n);
  return ((x << shift) | (x >> (64n - shift))) & MASK64;
}

function keccakF1600(st) {
  const bc = new Array(5);
  for (let round = 0; round < 24; round++) {
    for (let i = 0; i < 5; i++) {
      bc[i] = st[i] ^ st[i + 5] ^ st[i + 10] ^ st[i + 15] ^ st[i + 20];
    }
    for (let i = 0; i < 5; i++) {
      const t = bc[(i + 4) % 5] ^ rotl64(bc[(i + 1) % 5], 1);
      for (let j = 0; j < 25; j += 5) st[j + i] ^= t;
    }
    let t = st[1];
    for (let i = 0; i < 24; i++) {
      const j = KECCAK_PILN[i];
      bc[0] = st[j];
      st[j] = rotl64(t, KECCAK_ROTC[i]);
      t = bc[0];
    }
    for (let j = 0; j < 25; j += 5) {
      for (let i = 0; i < 5; i++) bc[i] = st[j + i];
      for (let i = 0; i < 5; i++) {
        st[j + i] ^= (~bc[(i + 1) % 5] & MASK64) & bc[(i + 2) % 5];
      }
    }
    st[0] ^= KECCAK_RC[round];
  }
}

export function keccak256Hex(input) {
  const bytes = input instanceof Uint8Array
    ? input
    : new TextEncoder().encode(String(input ?? ""));
  const rate = 136; // 1088 bits
  const st = new Array(25).fill(0n);

  let offset = 0;
  while (offset + rate <= bytes.length) {
    for (let i = 0; i < rate; i += 8) {
      let lane = 0n;
      for (let b = 0; b < 8; b++) lane |= BigInt(bytes[offset + i + b]) << BigInt(b * 8);
      st[i >> 3] ^= lane;
    }
    keccakF1600(st);
    offset += rate;
  }

  const block = new Uint8Array(rate);
  const rem = bytes.length - offset;
  for (let i = 0; i < rem; i++) block[i] = bytes[offset + i];
  block[rem] ^= 0x01; // Ethereum Keccak-256 padding (distinct from NIST SHA3 0x06)
  block[rate - 1] ^= 0x80;

  for (let i = 0; i < rate; i += 8) {
    let lane = 0n;
    for (let b = 0; b < 8; b++) lane |= BigInt(block[i + b]) << BigInt(b * 8);
    st[i >> 3] ^= lane;
  }
  keccakF1600(st);

  let hex = "";
  for (let i = 0; i < 4; i++) {
    let lane = st[i];
    for (let b = 0; b < 8; b++) {
      hex += Number((lane >> BigInt(b * 8)) & 0xffn).toString(16).padStart(2, "0");
    }
  }
  return hex;
}

export function computeSelector(signature) {
  const normalized = String(signature || "").trim().replace(/\s+/g, "");
  if (!normalized) return { normalized: "", selector: "", hash: "" };
  const hash = keccak256Hex(normalized);
  return {
    normalized,
    selector: "0x" + hash.slice(0, 8),
    hash: "0x" + hash
  };
}

// --- 3. Exact BigInt EVM Unit Converter & Calldata Gas Analyzer ---
function parseDecimalToBigInt(raw, decimals) {
  const cleaned = String(raw ?? "").trim().replace(/,/g, "");
  if (!cleaned || !/^\d*(\.\d*)?$/.test(cleaned) || cleaned === ".") {
    throw new Error("Enter a valid non-negative decimal number.");
  }
  const [wholePart = "0", fracPart = ""] = cleaned.split(".");
  const whole = wholePart || "0";
  if (fracPart.length > decimals) {
    throw new Error(`Too many decimal places (max ${decimals} for this unit).`);
  }
  const paddedFrac = fracPart.padEnd(decimals, "0");
  return BigInt(whole + paddedFrac);
}

function formatBigIntDecimal(value, decimals) {
  const str = value.toString().padStart(decimals + 1, "0");
  if (decimals === 0) return str;
  const whole = str.slice(0, -decimals);
  const frac = str.slice(-decimals).replace(/0+$/, "");
  return frac ? `${whole}.${frac}` : whole;
}

export function convertEvmUnits(valueStr, unit = "eth") {
  let wei;
  if (unit === "wei") {
    wei = parseDecimalToBigInt(valueStr, 0);
  } else if (unit === "gwei") {
    wei = parseDecimalToBigInt(valueStr, 9);
  } else if (unit === "eth") {
    wei = parseDecimalToBigInt(valueStr, 18);
  } else {
    throw new Error("Unknown unit. Expected wei, gwei, or eth.");
  }
  return {
    wei: wei.toString(),
    gwei: formatBigIntDecimal(wei, 9),
    eth: formatBigIntDecimal(wei, 18)
  };
}

export function analyzeCalldata(hexStr, { gasPriceGwei = 12, nativeUsd = 2600, extraGas = 0, selectorRegistry = {} } = {}) {
  const raw = String(hexStr || "").trim();
  const clean = raw.startsWith("0x") || raw.startsWith("0X") ? raw.slice(2) : raw;
  if (clean && !/^[0-9a-fA-F]+$/.test(clean)) {
    throw new Error("Calldata must be valid hexadecimal (0-9, a-f).");
  }
  if (clean.length % 2 !== 0) {
    throw new Error("Calldata hex string must have an even number of characters.");
  }
  const lower = clean.toLowerCase();
  const byteLength = lower.length / 2;
  let zeroBytes = 0;
  let nonZeroBytes = 0;
  for (let i = 0; i < lower.length; i += 2) {
    if (lower[i] === "0" && lower[i + 1] === "0") zeroBytes++;
    else nonZeroBytes++;
  }
  const selectorHex = lower.length >= 8 ? lower.slice(0, 8) : "";
  const selector = selectorHex ? "0x" + selectorHex : "";
  const matchedSignature = selectorHex ? selectorRegistry[selectorHex] || null : null;

  const argsHex = lower.length > 8 ? lower.slice(8) : "";
  const words = [];
  for (let i = 0; i < argsHex.length; i += 64) {
    const chunk = argsHex.slice(i, i + 64);
    const isAddress = chunk.length === 64 && chunk.startsWith("000000000000000000000000") && !/^0+$/.test(chunk.slice(24));
    let asUint = "";
    try {
      asUint = BigInt("0x" + chunk).toString();
    } catch {
      asUint = "";
    }
    words.push({
      index: words.length,
      hex: "0x" + chunk,
      addressGuess: isAddress ? "0x" + chunk.slice(24) : null,
      uint: asUint
    });
  }

  const calldataGas = zeroBytes * 4 + nonZeroBytes * 16;
  const intrinsicGas = 21000 + calldataGas;
  const totalGas = intrinsicGas + Math.max(0, Math.round(Number(extraGas) || 0));
  const gwei = Math.max(0, Number(gasPriceGwei) || 0);
  const usd = Math.max(0, Number(nativeUsd) || 0);
  const nativeCost = (totalGas * gwei) / 1e9;
  const usdCost = nativeCost * usd;

  return {
    byteLength,
    zeroBytes,
    nonZeroBytes,
    selector,
    matchedSignature,
    words,
    calldataGas,
    intrinsicGas,
    totalGas,
    nativeCost,
    usdCost
  };
}

// --- 4. Prediction Market EV, Odds, Kelly & Multi-Outcome Arb ---
export function calculatePolymarket({
  price = 0.55,
  trueProbPct = 62,
  stakeUsd = 100,
  bankrollUsd = 1000,
  feeBps = 0
}) {
  const p = Number(price);
  const q = Number(trueProbPct) / 100;
  const stake = Math.max(0, Number(stakeUsd) || 0);
  const bankroll = Math.max(0, Number(bankrollUsd) || 0);
  const feeRate = Math.max(0, Number(feeBps) || 0) / 10000;

  if (!(p > 0 && p < 1)) throw new Error("Share price must be strictly between 0.01 and 0.99.");
  if (!(q >= 0 && q <= 1)) throw new Error("Estimated probability must be between 0% and 100%.");

  const effectiveCost = Math.min(0.9999, p * (1 + feeRate));
  const impliedProbPct = p * 100;
  const edgePct = (q - effectiveCost) * 100;
  const decimalOdds = 1 / effectiveCost;
  const netOddsB = decimalOdds - 1;
  const americanOdds = p >= 0.5
    ? Math.round((-p / (1 - p)) * 100)
    : Math.round(((1 - p) / p) * 100);

  const shares = stake / effectiveCost;
  const payoutIfWin = shares;
  const netProfitIfWin = payoutIfWin - stake;
  const evUsd = q * netProfitIfWin - (1 - q) * stake;
  const roiPct = stake > 0 ? (evUsd / stake) * 100 : (q / effectiveCost - 1) * 100;

  const rawKelly = netOddsB > 0 ? (netOddsB * q - (1 - q)) / netOddsB : 0;
  const fullKellyFrac = Math.max(0, Math.min(1, rawKelly));
  const halfKellyFrac = fullKellyFrac / 2;
  const quarterKellyFrac = fullKellyFrac / 4;

  return {
    impliedProbPct,
    edgePct,
    decimalOdds,
    americanOdds: americanOdds > 0 ? `+${americanOdds}` : `${americanOdds}`,
    shares,
    payoutIfWin,
    netProfitIfWin,
    evUsd,
    roiPct,
    fullKellyPct: fullKellyFrac * 100,
    halfKellyPct: halfKellyFrac * 100,
    quarterKellyPct: quarterKellyFrac * 100,
    fullKellyUsd: bankroll * fullKellyFrac,
    halfKellyUsd: bankroll * halfKellyFrac,
    quarterKellyUsd: bankroll * quarterKellyFrac
  };
}

export function calculateMultiOutcomeArb(outcomes, totalStakeUsd = 1000) {
  const valid = (outcomes || [])
    .map((o, i) => ({
      label: String(o.label || `Outcome ${i + 1}`),
      price: Number(o.price)
    }))
    .filter((o) => Number.isFinite(o.price) && o.price > 0 && o.price < 1);

  if (valid.length < 2) {
    throw new Error("Provide at least 2 valid outcomes priced between 0.01 and 0.99.");
  }
  const sumProb = valid.reduce((acc, o) => acc + o.price, 0);
  const overroundPct = (sumProb - 1) * 100;
  const isArb = sumProb < 1;
  const stake = Math.max(0, Number(totalStakeUsd) || 0);
  const guaranteedPayout = stake / sumProb;
  const guaranteedProfit = guaranteedPayout - stake;
  const guaranteedRoiPct = stake > 0 ? (guaranteedProfit / stake) * 100 : (1 / sumProb - 1) * 100;

  const allocations = valid.map((o) => {
    const allocStake = (o.price / sumProb) * stake;
    const shares = allocStake / o.price;
    return {
      label: o.label,
      price: o.price,
      impliedPct: o.price * 100,
      stakeUsd: allocStake,
      shares
    };
  });

  return {
    sumProbPct: sumProb * 100,
    overroundPct,
    isArb,
    guaranteedPayout,
    guaranteedProfit,
    guaranteedRoiPct,
    allocations
  };
}

// --- 5. Local Dev Utils (JWT, JSON, Base64/Hex, Timestamp) ---
export function base64EncodeUtf8(str) {
  const bytes = new TextEncoder().encode(String(str ?? ""));
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

export function base64DecodeUtf8(b64) {
  const cleaned = String(b64 ?? "").trim().replace(/-/g, "+").replace(/_/g, "/");
  const pad = cleaned.length % 4 === 0 ? "" : "=".repeat(4 - (cleaned.length % 4));
  const bin = atob(cleaned + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

export function hexEncodeUtf8(str) {
  const bytes = new TextEncoder().encode(String(str ?? ""));
  let out = "";
  for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, "0");
  return out;
}

export function hexDecodeUtf8(hex) {
  const clean = String(hex ?? "").trim().replace(/^0x/i, "").replace(/\s+/g, "");
  if (clean.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(clean)) {
    throw new Error("Invalid hex string.");
  }
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    bytes[i / 2] = parseInt(clean.slice(i, i + 2), 16);
  }
  return new TextDecoder().decode(bytes);
}

export function decodeJwtLocal(token, nowSec = Math.floor(Date.now() / 1000)) {
  const parts = String(token || "").trim().split(".");
  if (parts.length < 2 || parts.length > 3) {
    throw new Error("JWT must contain 2 or 3 dot-separated segments (header.payload.signature).");
  }
  const header = JSON.parse(base64DecodeUtf8(parts[0]));
  const payload = JSON.parse(base64DecodeUtf8(parts[1]));
  const signature = parts[2] || "";
  const claims = {};
  if (typeof payload.iat === "number") claims.iatIso = new Date(payload.iat * 1000).toISOString();
  if (typeof payload.nbf === "number") claims.nbfIso = new Date(payload.nbf * 1000).toISOString();
  if (typeof payload.exp === "number") {
    claims.expIso = new Date(payload.exp * 1000).toISOString();
    claims.expired = payload.exp <= nowSec;
    claims.deltaSec = payload.exp - nowSec;
  }
  return { header, payload, signature, claims };
}

function sortJsonKeys(val) {
  if (Array.isArray(val)) return val.map(sortJsonKeys);
  if (val && typeof val === "object") {
    const out = {};
    for (const k of Object.keys(val).sort()) out[k] = sortJsonKeys(val[k]);
    return out;
  }
  return val;
}

export function formatJsonLocal(raw, mode = "pretty") {
  const parsed = JSON.parse(String(raw ?? ""));
  const target = mode === "sort" ? sortJsonKeys(parsed) : parsed;
  const output = mode === "minify" ? JSON.stringify(target) : JSON.stringify(target, null, 2);
  const bytes = new TextEncoder().encode(output).length;
  return { output, bytes, valid: true };
}

export function convertTimestamp(rawInput) {
  const s = String(rawInput ?? "").trim();
  if (!s) throw new Error("Enter a Unix timestamp or ISO-8601 date string.");
  let ms;
  if (/^-?\d+$/.test(s)) {
    const n = Number(s);
    ms = Math.abs(n) >= 1e12 ? n : n * 1000;
  } else {
    ms = Date.parse(s);
  }
  if (!Number.isFinite(ms)) throw new Error("Unrecognized timestamp or date format.");
  const d = new Date(ms);
  return {
    unixSeconds: Math.floor(ms / 1000),
    unixMillis: ms,
    isoUtc: d.toISOString(),
    rfc2822: d.toUTCString()
  };
}

// --- 6. Cron Expression Explainer + Next 10 UTC Run Times & Regex Tester ---
const MONTH_ALIAS = { JAN: 1, FEB: 2, MAR: 3, APR: 4, MAY: 5, JUN: 6, JUL: 7, AUG: 8, SEP: 9, OCT: 10, NOV: 11, DEC: 12 };
const DOW_ALIAS = { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };
const DOW_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseCronField(raw, min, max, aliases = null, isDow = false) {
  const set = new Set();
  const upper = String(raw || "").trim().toUpperCase();
  if (!upper) throw new Error("Empty cron field.");

  const resolveVal = (tok) => {
    if (aliases && Object.prototype.hasOwnProperty.call(aliases, tok)) return aliases[tok];
    if (!/^\d+$/.test(tok)) throw new Error(`Invalid cron token "${tok}".`);
    let n = Number(tok);
    if (isDow && n === 7) n = 0;
    if (n < min || n > max) throw new Error(`Cron value ${n} out of range [${min}..${max}].`);
    return n;
  };

  for (const part of upper.split(",")) {
    const [rangePart, stepPart] = part.split("/");
    if (part.split("/").length > 2) throw new Error(`Invalid step syntax "${part}".`);
    const step = stepPart !== undefined ? Number(stepPart) : 1;
    if (!Number.isInteger(step) || step <= 0) throw new Error(`Invalid step "${stepPart}".`);

    if (rangePart === "*") {
      for (let v = min; v <= max; v += step) set.add(v);
    } else if (rangePart.includes("-")) {
      const [startTok, endTok] = rangePart.split("-");
      const start = resolveVal(startTok);
      const end = resolveVal(endTok);
      if (start > end) throw new Error(`Invalid range "${rangePart}".`);
      for (let v = start; v <= end; v += step) set.add(v);
    } else {
      const start = resolveVal(rangePart);
      if (stepPart !== undefined) {
        for (let v = start; v <= max; v += step) set.add(v);
      } else {
        set.add(start);
      }
    }
  }
  return { raw, isWildcard: upper === "*", values: Array.from(set).sort((a, b) => a - b), set };
}

function describeCron(fields) {
  const [minF, hourF, domF, monF, dowF] = fields;
  const parts = [];

  if (minF.raw === "*" && hourF.raw === "*") {
    parts.push("Every minute");
  } else if (minF.raw.startsWith("*/") && hourF.raw === "*") {
    parts.push(`Every ${minF.raw.slice(2)} minutes`);
  } else if (!minF.isWildcard && hourF.isWildcard) {
    parts.push(`At minute ${minF.values.join(", ")} past every hour`);
  } else if (minF.values.length === 1 && hourF.values.length === 1) {
    parts.push(`At ${String(hourF.values[0]).padStart(2, "0")}:${String(minF.values[0]).padStart(2, "0")} UTC`);
  } else {
    const mTxt = minF.isWildcard ? "every minute" : `minute ${minF.values.join(", ")}`;
    const hTxt = hourF.isWildcard ? "every hour" : `hour ${hourF.values.join(", ")}`;
    parts.push(`At ${mTxt} of ${hTxt} UTC`);
  }

  if (!domF.isWildcard) parts.push(`on day ${domF.values.join(", ")} of the month`);
  if (!monF.isWildcard) parts.push(`in ${monF.values.map((m) => MONTH_NAMES[m]).join(", ")}`);
  if (!dowF.isWildcard) parts.push(`on ${dowF.values.map((d) => DOW_NAMES[d]).join(", ")}`);
  return parts.join(" ");
}

export function explainAndScheduleCron(expr, fromDate = new Date(), count = 10) {
  const tokens = String(expr || "").trim().split(/\s+/);
  if (tokens.length !== 5) {
    throw new Error("Standard 5-field cron required: minute hour day-of-month month day-of-week.");
  }
  const minF = parseCronField(tokens[0], 0, 59);
  const hourF = parseCronField(tokens[1], 0, 23);
  const domF = parseCronField(tokens[2], 1, 31);
  const monF = parseCronField(tokens[3], 1, 12, MONTH_ALIAS);
  const dowF = parseCronField(tokens[4], 0, 6, DOW_ALIAS, true);

  const runs = [];
  const start = new Date(fromDate.getTime());
  start.setUTCSeconds(0, 0);
  start.setUTCMinutes(start.getUTCMinutes() + 1);

  const cursor = new Date(start.getTime());
  const maxYear = cursor.getUTCFullYear() + 5;
  let safety = 0;

  while (runs.length < count && cursor.getUTCFullYear() <= maxYear && safety < 200000) {
    safety++;
    const month = cursor.getUTCMonth() + 1;
    if (!monF.set.has(month)) {
      cursor.setUTCMonth(cursor.getUTCMonth() + 1, 1);
      cursor.setUTCHours(0, 0, 0, 0);
      continue;
    }
    const dom = cursor.getUTCDate();
    const dow = cursor.getUTCDay();
    const dayMatch = (!domF.isWildcard && !dowF.isWildcard)
      ? (domF.set.has(dom) || dowF.set.has(dow))
      : (domF.set.has(dom) && dowF.set.has(dow));
    if (!dayMatch) {
      cursor.setUTCDate(cursor.getUTCDate() + 1);
      cursor.setUTCHours(0, 0, 0, 0);
      continue;
    }
    const hour = cursor.getUTCHours();
    if (!hourF.set.has(hour)) {
      cursor.setUTCHours(cursor.getUTCHours() + 1, 0, 0, 0);
      continue;
    }
    const minute = cursor.getUTCMinutes();
    if (!minF.set.has(minute)) {
      cursor.setUTCMinutes(cursor.getUTCMinutes() + 1, 0, 0);
      continue;
    }
    runs.push(cursor.toISOString());
    cursor.setUTCMinutes(cursor.getUTCMinutes() + 1, 0, 0);
  }

  return {
    expression: tokens.join(" "),
    summary: describeCron([minF, hourF, domF, monF, dowF]),
    fields: [
      { label: "Minute", raw: minF.raw, count: minF.values.length },
      { label: "Hour", raw: hourF.raw, count: hourF.values.length },
      { label: "Day (Month)", raw: domF.raw, count: domF.values.length },
      { label: "Month", raw: monF.raw, count: monF.values.length },
      { label: "Day (Week)", raw: dowF.raw, count: dowF.values.length }
    ],
    nextRuns: runs
  };
}

export function testRegexLocal(pattern, flags = "g", text = "", replacement = null) {
  if (!pattern) return { valid: true, matches: [], replaced: text };
  const cleanFlags = String(flags || "").replace(/[^gimsuy]/g, "");
  const re = new RegExp(pattern, cleanFlags);
  const matches = [];
  const str = String(text ?? "");

  if (cleanFlags.includes("g")) {
    let m;
    let guard = 0;
    while ((m = re.exec(str)) !== null && guard < 200) {
      guard++;
      matches.push({
        match: m[0],
        index: m.index,
        groups: m.slice(1)
      });
      if (m[0] === "") re.lastIndex++;
    }
  } else {
    const m = re.exec(str);
    if (m) {
      matches.push({
        match: m[0],
        index: m.index,
        groups: m.slice(1)
      });
    }
  }
  const replaced = replacement !== null ? str.replace(new RegExp(pattern, cleanFlags), String(replacement)) : null;
  return { valid: true, matches, replaced };
}
