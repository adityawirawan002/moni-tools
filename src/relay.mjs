import {
  RELAY_API_BASE,
  RELAY_FEE_BPS,
  RELAY_FEE_RECIPIENT,
  USER_AGENT
} from "./config.mjs";

const EVM_ADDRESS_RE = /^0x[0-9a-f]{40}$/i;
const UINT_STRING_RE = /^[1-9][0-9]{0,77}$/;
const TRADE_TYPES = new Set(["EXACT_INPUT", "EXACT_OUTPUT", "EXPECTED_OUTPUT"]);

export function parseRelayQuoteParams(input = {}) {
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

export async function fetchRelayQuote(input = {}, env = {}, fetchImpl = globalThis.fetch) {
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
