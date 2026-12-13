const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function readBootData() {
  const el = document.getElementById("mt-data");
  if (!el) return {};
  try {
    return JSON.parse(el.textContent || "{}");
  } catch {
    return {};
  }
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fmtUsd(n) {
  if (!Number.isFinite(n)) return "$0.00";
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs === 0) return "$0.00";
  if (abs < 0.01) return sign + "$" + abs.toFixed(6);
  if (abs < 1) return sign + "$" + abs.toFixed(4);
  return sign + "$" + abs.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtNum(n, maxFrac = 6) {
  if (!Number.isFinite(n)) return "0";
  return n.toLocaleString("en-US", { maximumFractionDigits: maxFrac });
}

async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
    if (btn) {
      const prev = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => { btn.textContent = prev; }, 1400);
    }
  } catch {
    if (btn) {
      btn.textContent = "Copy failed";
      setTimeout(() => { btn.textContent = "Copy"; }, 1400);
    }
  }
}

// --- Tabs helper ---
function initTabs(root = document) {
  const bars = $$("[data-tab-group]", root);
  bars.forEach((bar) => {
    const group = bar.getAttribute("data-tab-group");
    const btns = $$(".tab-btn", bar);
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        $$(`[data-tab-panel="${group}"]`).forEach((p) => {
          p.classList.toggle("active", p.getAttribute("data-panel") === target);
        });
      });
    });
  });
}

// --- Swap Widget (Home, /swap, /swap/:slug, /tma) ---
function initSwapWidgets(boot) {
  const widgets = $$("[data-swap-widget]");
  if (!widgets.length) return;

  function decimalToBaseUnits(amountStr, decimals) {
    const clean = String(amountStr || "").trim();
    if (!/^\d+(\.\d+)?$/.test(clean)) return null;
    const parts = clean.split(".");
    const whole = parts[0] || "0";
    const fracRaw = parts[1] || "";
    const frac = fracRaw.slice(0, decimals).padEnd(decimals, "0");
    const combined = `${whole}${frac}`.replace(/^0+/, "");
    return combined || null;
  }

  function parseRelayAssetVal(val, sel) {
    const [chainStr, addr] = String(val || "").split(":");
    const opt = sel?.selectedOptions?.[0];
    return {
      chainId: Number(chainStr),
      address: addr || "",
      decimals: Number(opt?.getAttribute("data-decimals") || 18),
      symbol: opt?.getAttribute("data-symbol") || "TOKEN"
    };
  }

  widgets.forEach((widget) => {
    const modeBtns = $$("[data-swap-mode-btn]", widget);
    const panes = $$("[data-swap-pane]", widget);
    const badgeEl = $("[data-swap-badge]", widget);

    const fromSel = $("[data-swap-from]", widget);
    const toSel = $("[data-swap-to]", widget);
    const amtInput = $("[data-swap-amount]", widget);
    const flipBtn = $("[data-swap-flip]", widget);
    const refreshBtn = $("[data-swap-refresh]", widget);
    const loadCoinsBtn = $("[data-load-coins]", widget);
    const rateEl = $("[data-swap-rate]", widget);
    const estEl = $("[data-swap-est]", widget);
    const minEl = $("[data-swap-min]", widget);
    const maxEl = $("[data-swap-max]", widget);
    const statusEl = $("[data-swap-status]", widget);
    const metaEl = $("[data-swap-meta]", widget);
    const shiftForm = $("[data-shift-form]", widget);
    const shiftResult = $("[data-shift-result]", widget);

    const relayFromSel = $("[data-relay-from]", widget);
    const relayToSel = $("[data-relay-to]", widget);
    const relayAmtInput = $("[data-relay-amount]", widget);
    const relayUserInput = $("[data-relay-user]", widget);
    const relayFlipBtn = $("[data-relay-flip]", widget);
    const relayRefreshBtn = $("[data-relay-refresh]", widget);
    const relayOutEl = $("[data-relay-out]", widget);
    const relayRateEl = $("[data-relay-rate]", widget);
    const relayTimeEl = $("[data-relay-time]", widget);
    const relayFeeEl = $("[data-relay-fee]", widget);
    const relayStatusEl = $("[data-relay-status]", widget);
    const relayMetaEl = $("[data-relay-meta]", widget);

    let currentQuote = null;
    let relayLoadedOnce = false;

    function setSwapMode(mode) {
      modeBtns.forEach((btn) => {
        const active = btn.getAttribute("data-swap-mode-btn") === mode;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
      });
      panes.forEach((pane) => {
        const active = pane.getAttribute("data-swap-pane") === mode;
        pane.hidden = !active;
      });
      if (badgeEl) {
        badgeEl.textContent = mode === "relay" ? "Relay 59-Chain (0.25%)" : "SideShift v2 (197-Coin)";
      }
      if (mode === "relay" && !relayLoadedOnce) {
        relayLoadedOnce = true;
        fetchRelay();
      }
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => setSwapMode(btn.getAttribute("data-swap-mode-btn")));
    });

    async function fetchRelay() {
      if (!relayFromSel || !relayToSel) return;
      const orig = parseRelayAssetVal(relayFromSel.value, relayFromSel);
      const dest = parseRelayAssetVal(relayToSel.value, relayToSel);
      const baseAmt = decimalToBaseUnits(relayAmtInput?.value || "0.1", orig.decimals);
      if (!baseAmt) {
        if (relayStatusEl) {
          relayStatusEl.className = "status-banner amber";
          relayStatusEl.textContent = "Enter a positive numeric amount to request a Relay 59-chain quote.";
        }
        return;
      }
      if (relayStatusEl) {
        relayStatusEl.className = "status-banner";
        relayStatusEl.textContent = `Quoting Relay bridge ${orig.symbol} (chain ${orig.chainId}) → ${dest.symbol} (chain ${dest.chainId})...`;
      }
      try {
        const payload = {
          originChainId: orig.chainId,
          destinationChainId: dest.chainId,
          originCurrency: orig.address,
          destinationCurrency: dest.address,
          amount: baseAmt,
          tradeType: "EXACT_INPUT"
        };
        const userAddr = String(relayUserInput?.value || "").trim();
        if (userAddr) payload.user = userAddr;
        const res = await fetch("/api/relay-quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          if (relayOutEl) relayOutEl.textContent = "Unavailable";
          if (relayRateEl) relayRateEl.textContent = "—";
          if (relayTimeEl) relayTimeEl.textContent = "—";
          if (relayFeeEl) relayFeeEl.textContent = "—";
          if (relayStatusEl) {
            relayStatusEl.className = "status-banner bad";
            relayStatusEl.textContent = `${data.code || "RELAY_ERROR"}: ${data.message || "Relay quote unavailable."}`;
          }
          return;
        }
        const q = data.quote || {};
        if (relayOutEl) {
          relayOutEl.textContent = `${fmtNum(Number(q.amountOutFormatted || 0), 6)} ${q.destinationSymbol || dest.symbol}`;
          relayOutEl.classList.remove("quote-flash");
          void relayOutEl.offsetWidth;
          relayOutEl.classList.add("quote-flash");
        }
        if (relayRateEl) {
          const rateStr = q.rate ? fmtNum(Number(q.rate), 6) : "—";
          const impStr = q.totalImpactPercent ? ` (${q.totalImpactPercent}%)` : "";
          relayRateEl.textContent = `${rateStr}${impStr}`;
        }
        if (relayTimeEl) {
          relayTimeEl.textContent = q.timeEstimateSeconds != null ? `~${q.timeEstimateSeconds}s` : "Instant";
        }
        if (relayFeeEl) {
          relayFeeEl.textContent = q.appFeeUsd ? `$${fmtNum(Number(q.appFeeUsd), 4)}` : `${data.feeBps || 25} bps`;
        }
        if (relayStatusEl) {
          relayStatusEl.className = "status-banner good";
          const usdText = q.amountOutUsd ? ` (~$${fmtNum(Number(q.amountOutUsd), 2)})` : "";
          const stepsCount = Array.isArray(data.steps) ? data.steps.length : 0;
          relayStatusEl.textContent = `Live Relay quote ready${usdText} · ${stepsCount} executable EVM step(s) · Zero geo-block.`;
        }
        if (relayMetaEl) {
          relayMetaEl.textContent = `Source: Relay.link (25 bps app fee · Gas $${q.gasFeeUsd || "0"} · Relayer $${q.relayerFeeUsd || "0"}) · ${new Date(data.fetchedAt).toUTCString()}`;
        }
      } catch (err) {
        if (relayStatusEl) {
          relayStatusEl.className = "status-banner bad";
          relayStatusEl.textContent = `Network error fetching Relay quote: ${err?.message || "request failed"}`;
        }
      }
    }

    if (relayFromSel) relayFromSel.addEventListener("change", fetchRelay);
    if (relayToSel) relayToSel.addEventListener("change", fetchRelay);
    if (relayRefreshBtn) relayRefreshBtn.addEventListener("click", fetchRelay);
    if (relayFlipBtn) {
      relayFlipBtn.addEventListener("click", () => {
        if (!relayFromSel || !relayToSel) return;
        const prev = relayFromSel.value;
        relayFromSel.value = relayToSel.value;
        relayToSel.value = prev;
        fetchRelay();
      });
    }

    function renderEstimate() {
      if (!currentQuote) {
        if (estEl) estEl.textContent = "—";
        return;
      }
      const amt = Number(amtInput?.value || 0);
      const rate = Number(currentQuote.rate);
      if (Number.isFinite(amt) && amt > 0 && Number.isFinite(rate)) {
        const est = amt * rate;
        if (estEl) estEl.textContent = `${fmtNum(est, 6)} ${currentQuote.settleCoin}`;
        const minV = Number(currentQuote.min);
        const maxV = Number(currentQuote.max);
        if (statusEl) {
          if (amt < minV) {
            statusEl.className = "status-banner amber";
            statusEl.textContent = `Amount is below minimum deposit (${currentQuote.min} ${currentQuote.depositCoin}).`;
          } else if (amt > maxV) {
            statusEl.className = "status-banner amber";
            statusEl.textContent = `Amount exceeds single-shift maximum (${currentQuote.max} ${currentQuote.depositCoin}).`;
          } else {
            statusEl.className = "status-banner good";
            statusEl.textContent = `Live SideShift v2 quote: ${currentQuote.depositCoin} (${currentQuote.depositNetwork}) → ${currentQuote.settleCoin} (${currentQuote.settleNetwork}). Non-custodial, zero KYC.`;
          }
        }
      } else if (estEl) {
        estEl.textContent = "—";
      }
    }

    async function fetchQuote() {
      const from = fromSel?.value;
      const to = toSel?.value;
      if (!from || !to) return;
      if (statusEl) {
        statusEl.className = "status-banner";
        statusEl.textContent = `Fetching live SideShift v2 rate for ${from} → ${to}...`;
      }
      try {
        const res = await fetch(`/api/pair?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`);
        const data = await res.json();
        if (!res.ok || !data.ok) {
          currentQuote = null;
          if (rateEl) rateEl.textContent = "Unavailable";
          if (minEl) minEl.textContent = "—";
          if (maxEl) maxEl.textContent = "—";
          if (estEl) estEl.textContent = "—";
          if (statusEl) {
            statusEl.className = "status-banner bad";
            statusEl.textContent = `${data.code || "ERROR"}: ${data.message || "Pair currently unavailable upstream on SideShift v2."}`;
          }
          return;
        }
        currentQuote = data.quote;
        if (rateEl) {
          rateEl.textContent = `1 ${currentQuote.depositCoin} = ${fmtNum(Number(currentQuote.rate), 6)} ${currentQuote.settleCoin}`;
          rateEl.classList.remove("quote-flash");
          void rateEl.offsetWidth;
          rateEl.classList.add("quote-flash");
        }
        if (minEl) minEl.textContent = `${currentQuote.min} ${currentQuote.depositCoin}`;
        if (maxEl) maxEl.textContent = `${currentQuote.max} ${currentQuote.depositCoin}`;
        if (metaEl) {
          const cacheTag = data.cached ? "cached 30s" : "fresh";
          metaEl.textContent = `Source: SideShift v2 (${cacheTag}) · ${new Date(data.fetchedAt).toUTCString()}`;
        }
        renderEstimate();
      } catch (err) {
        currentQuote = null;
        if (statusEl) {
          statusEl.className = "status-banner bad";
          statusEl.textContent = `Network error fetching quote: ${err?.message || "request failed"}`;
        }
      }
    }

    if (fromSel) fromSel.addEventListener("change", fetchQuote);
    if (toSel) toSel.addEventListener("change", fetchQuote);
    if (amtInput) amtInput.addEventListener("input", renderEstimate);
    if (refreshBtn) refreshBtn.addEventListener("click", fetchQuote);
    if (flipBtn) {
      flipBtn.addEventListener("click", () => {
        if (!fromSel || !toSel) return;
        const prevFrom = fromSel.value;
        fromSel.value = toSel.value;
        toSel.value = prevFrom;
        fetchQuote();
      });
    }

    if (loadCoinsBtn) {
      loadCoinsBtn.addEventListener("click", async () => {
        loadCoinsBtn.disabled = true;
        loadCoinsBtn.textContent = "Loading 197 coins...";
        try {
          const res = await fetch("/api/coins");
          const data = await res.json();
          if (!res.ok || !data.ok) throw new Error(data.message || "Failed to load coins");
          const opts = [];
          data.coins.forEach((c) => {
            c.networks.forEach((net) => {
              const val = `${c.coin.toLowerCase()}-${net.toLowerCase()}`;
              opts.push({ val, label: `${c.coin} (${net}) — ${c.name}` });
            });
          });
          opts.sort((a, b) => a.label.localeCompare(b.label));
          const curFrom = fromSel.value;
          const curTo = toSel.value;
          const html = opts.map((o) => `<option value="${esc(o.val)}">${esc(o.label)}</option>`).join("");
          fromSel.innerHTML = html;
          toSel.innerHTML = html;
          fromSel.value = curFrom;
          toSel.value = curTo;
          loadCoinsBtn.textContent = `${data.totalCoins} coins loaded`;
        } catch (err) {
          loadCoinsBtn.disabled = false;
          loadCoinsBtn.textContent = "Retry loading coins";
          if (statusEl) {
            statusEl.className = "status-banner bad";
            statusEl.textContent = err.message;
          }
        }
      });
    }

    if (shiftForm) {
      shiftForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!currentQuote) {
          if (shiftResult) {
            shiftResult.className = "status-banner bad";
            shiftResult.textContent = "Load a live pair quote before creating a shift.";
          }
          return;
        }
        const fd = new FormData(shiftForm);
        const payload = {
          depositCoin: currentQuote.depositCoin,
          depositNetwork: currentQuote.depositNetwork,
          settleCoin: currentQuote.settleCoin,
          settleNetwork: currentQuote.settleNetwork,
          settleAddress: String(fd.get("settleAddress") || "").trim(),
          refundAddress: String(fd.get("refundAddress") || "").trim(),
          type: String(fd.get("shiftType") || "variable"),
          depositAmount: amtInput?.value || ""
        };
        if (shiftResult) {
          shiftResult.className = "status-banner";
          shiftResult.textContent = "Requesting non-custodial SideShift v2 order...";
        }
        try {
          const res = await fetch("/api/shift", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            if (shiftResult) {
              shiftResult.className = "status-banner amber";
              shiftResult.textContent = `${data.code || "SHIFT_ERROR"} (${res.status}): ${data.message || "Shift creation unavailable."}`;
            }
            return;
          }
          if (shiftResult) {
            shiftResult.className = "status-banner good";
            shiftResult.innerHTML = `<strong>Shift Created (${esc(data.shift.id)})</strong><br>Deposit Address: <span class="mono">${esc(data.shift.depositAddress)}</span><br>Expires: ${esc(data.shift.expiresAt || "See SideShift status")}`;
          }
        } catch (err) {
          if (shiftResult) {
            shiftResult.className = "status-banner bad";
            shiftResult.textContent = `Request failed: ${err?.message || "network error"}`;
          }
        }
      });
    }

    fetchQuote();
  });
}

// --- LLM Cost Calculator (/llm-cost and /tma) ---
function initLlmCalculator(boot) {
  const root = $("[data-tool='llm-cost']");
  if (!root) return;
  const models = boot.llmModels || [];
  const promptBox = $("#llm-prompt", root);
  const promptStats = $("#llm-prompt-stats", root);
  const applyPromptBtn = $("#llm-apply-prompt", root);
  const inEl = $("#llm-in", root);
  const outEl = $("#llm-out", root);
  const reqEl = $("#llm-req", root);
  const cacheEl = $("#llm-cache", root);
  const cacheValEl = $("#llm-cache-val", root);
  const batchEl = $("#llm-batch", root);
  const providerEl = $("#llm-provider", root);
  const focusModelEl = $("#llm-focus", root);
  const shareBtn = $("#llm-share", root);
  const tbody = $("#llm-tbody", root);
  const kpiPerReq = $("#llm-kpi-req", root);
  const kpiMonthly = $("#llm-kpi-month", root);
  const kpiAnnual = $("#llm-kpi-year", root);
  const kpiSavings = $("#llm-kpi-save", root);

  // Hydrate from URL query params when on /llm-cost
  if (location.pathname === "/llm-cost") {
    const qp = new URLSearchParams(location.search);
    if (qp.has("in") && inEl) inEl.value = qp.get("in");
    if (qp.has("out") && outEl) outEl.value = qp.get("out");
    if (qp.has("req") && reqEl) reqEl.value = qp.get("req");
    if (qp.has("cache") && cacheEl) cacheEl.value = qp.get("cache");
    if (qp.has("batch") && batchEl) batchEl.checked = qp.get("batch") === "1";
    if (qp.has("model") && focusModelEl) focusModelEl.value = qp.get("model");
  }

  function updatePromptEstimate() {
    if (!promptBox || !promptStats) return;
    const est = estimateTokens(promptBox.value);
    promptStats.textContent = `${est.tokens.toLocaleString()} est. tokens · ${est.words.toLocaleString()} words · ${est.chars.toLocaleString()} chars`;
    return est;
  }

  if (promptBox) {
    promptBox.addEventListener("input", updatePromptEstimate);
    updatePromptEstimate();
  }
  if (applyPromptBtn && promptBox && inEl) {
    applyPromptBtn.addEventListener("click", () => {
      const est = updatePromptEstimate();
      if (est && est.tokens > 0) {
        inEl.value = String(est.tokens);
        render();
      }
    });
  }

  function render() {
    const inputTokens = Number(inEl?.value || 0);
    const outputTokens = Number(outEl?.value || 0);
    const requestsPerDay = Number(reqEl?.value || 0);
    const cacheHitPct = Number(cacheEl?.value || 0);
    const batchMode = Boolean(batchEl?.checked);
    const providerFilter = providerEl?.value || "all";
    const focusId = focusModelEl?.value || "claude-sonnet-4";

    if (cacheValEl) cacheValEl.textContent = `${cacheHitPct}%`;

    const rows = calculateLlmCosts({
      inputTokens,
      outputTokens,
      requestsPerDay,
      cacheHitPct,
      batchMode,
      models
    });

    const selected = rows.find((r) => r.id === focusId) || rows[0];
    if (selected) {
      if (kpiPerReq) kpiPerReq.textContent = fmtUsd(selected.perRequest);
      if (kpiMonthly) kpiMonthly.textContent = fmtUsd(selected.monthly);
      if (kpiAnnual) kpiAnnual.textContent = fmtUsd(selected.annual);
      if (kpiSavings) kpiSavings.textContent = selected.savingsPct > 0.05 ? `-${selected.savingsPct.toFixed(1)}%` : "0.0%";
    }

    const visible = providerFilter === "all" ? rows : rows.filter((r) => r.provider === providerFilter);
    if (tbody) {
      tbody.innerHTML = visible
        .map((r) => {
          const hl = r.id === focusId ? ' class="highlight-row"' : "";
          return `<tr${hl}>
            <td><strong>${esc(r.name)}</strong><div class="field-hint">${esc(r.provider)} · ${esc(r.context)}</div></td>
            <td class="num">$${r.inputPer1M.toFixed(2)} / $${r.cachedPer1M.toFixed(3)} / $${r.outputPer1M.toFixed(2)}</td>
            <td class="num">${fmtUsd(r.perRequest)}</td>
            <td class="num">${fmtUsd(r.daily)}</td>
            <td class="num"><strong>${fmtUsd(r.monthly)}</strong></td>
            <td class="num">${fmtUsd(r.annual)}</td>
          </tr>`;
        })
        .join("");
    }

    if (location.pathname === "/llm-cost") {
      const params = new URLSearchParams({
        in: String(inputTokens),
        out: String(outputTokens),
        req: String(requestsPerDay),
        cache: String(cacheHitPct),
        batch: batchMode ? "1" : "0",
        model: focusId
      });
      history.replaceState(null, "", `/llm-cost?${params.toString()}`);
    }
  }

  [inEl, outEl, reqEl, cacheEl, batchEl, providerEl, focusModelEl].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el) el.addEventListener("change", render);
  });

  if (shareBtn) {
    shareBtn.addEventListener("click", () => copyText(location.href, shareBtn));
  }

  render();
}

// --- EVM Decoder (/evm-decoder) ---
function initEvmDecoder(boot) {
  const root = $("[data-tool='evm-decoder']");
  if (!root) return;
  const selectors = boot.evmSelectors || {};
  const chains = boot.evmChains || [];

  // 1. Unit converter
  const weiEl = $("#evm-wei", root);
  const gweiEl = $("#evm-gwei", root);
  const ethEl = $("#evm-eth", root);
  const unitErr = $("#evm-unit-err", root);

  function syncUnits(sourceUnit, rawVal) {
    if (!unitErr) return;
    try {
      const res = convertEvmUnits(rawVal, sourceUnit);
      if (sourceUnit !== "wei" && weiEl) weiEl.value = res.wei;
      if (sourceUnit !== "gwei" && gweiEl) gweiEl.value = res.gwei;
      if (sourceUnit !== "eth" && ethEl) ethEl.value = res.eth;
      unitErr.textContent = "Exact BigInt precision (1 ETH = 10⁹ Gwei = 10¹⁸ Wei).";
      unitErr.className = "field-hint";
    } catch (err) {
      unitErr.textContent = err.message;
      unitErr.className = "status-banner bad";
    }
  }

  if (weiEl) weiEl.addEventListener("input", () => syncUnits("wei", weiEl.value));
  if (gweiEl) gweiEl.addEventListener("input", () => syncUnits("gwei", gweiEl.value));
  if (ethEl) ethEl.addEventListener("input", () => syncUnits("eth", ethEl.value));

  // 2. Keccak-256 & 4-Byte Selector
  const sigInput = $("#evm-sig", root);
  const selOut = $("#evm-selector-out", root);
  const hashOut = $("#evm-keccak-out", root);
  const copySelBtn = $("#evm-copy-sel", root);

  function updateKeccak() {
    if (!sigInput) return;
    const res = computeSelector(sigInput.value);
    if (selOut) selOut.textContent = res.selector || "—";
    if (hashOut) hashOut.textContent = res.hash || "—";
  }
  if (sigInput) {
    sigInput.addEventListener("input", updateKeccak);
    updateKeccak();
  }
  if (copySelBtn && selOut) {
    copySelBtn.addEventListener("click", () => copyText(selOut.textContent, copySelBtn));
  }
  $$("[data-sig-preset]", root).forEach((chip) => {
    chip.addEventListener("click", () => {
      if (sigInput) {
        sigInput.value = chip.getAttribute("data-sig-preset");
        updateKeccak();
      }
    });
  });

  // 3. Calldata & Gas Analyzer
  const cdInput = $("#evm-calldata", root);
  const chainSel = $("#evm-chain", root);
  const gweiGasEl = $("#evm-gas-gwei", root);
  const nativeUsdEl = $("#evm-native-usd", root);
  const extraGasEl = $("#evm-extra-gas", root);
  const cdStatus = $("#evm-cd-status", root);
  const cdStats = $("#evm-cd-stats", root);
  const cdWordsBody = $("#evm-cd-words", root);

  function applyChainPreset() {
    const ch = chains.find((c) => c.id === chainSel?.value) || chains[0];
    if (!ch) return;
    if (gweiGasEl) gweiGasEl.value = String(ch.defaultGwei);
    if (nativeUsdEl) nativeUsdEl.value = String(ch.defaultNativeUsd);
    renderCalldata();
  }

  function renderCalldata() {
    if (!cdInput) return;
    const ch = chains.find((c) => c.id === chainSel?.value) || { symbol: "ETH", name: "Ethereum" };
    try {
      const info = analyzeCalldata(cdInput.value, {
        gasPriceGwei: gweiGasEl?.value,
        nativeUsd: nativeUsdEl?.value,
        extraGas: extraGasEl?.value,
        selectorRegistry: selectors
      });
      if (cdStatus) {
        cdStatus.className = info.matchedSignature ? "status-banner good" : "status-banner";
        cdStatus.innerHTML = info.selector
          ? `Selector <span class="mono">${esc(info.selector)}</span> — ${info.matchedSignature ? `<strong>${esc(info.matchedSignature)}</strong>` : "Unknown in local 36-selector table (raw words decoded below)."}`
          : "Empty calldata (standard native transfer: 21,000 intrinsic gas).";
      }
      if (cdStats) {
        cdStats.innerHTML = `
          <div class="stat-cell"><div class="stat-label">Calldata Size</div><div class="stat-val">${info.byteLength} B (${info.zeroBytes}z / ${info.nonZeroBytes}nz)</div></div>
          <div class="stat-cell"><div class="stat-label">Intrinsic Gas</div><div class="stat-val">${info.intrinsicGas.toLocaleString()}</div></div>
          <div class="stat-cell"><div class="stat-label">Total Gas</div><div class="stat-val">${info.totalGas.toLocaleString()}</div></div>
          <div class="stat-cell"><div class="stat-label">Est. Cost (${esc(ch.name)})</div><div class="stat-val amber">${fmtUsd(info.usdCost)}</div><div class="field-hint mono">${info.nativeCost.toFixed(7)} ${esc(ch.symbol)}</div></div>
        `;
      }
      if (cdWordsBody) {
        if (!info.words.length) {
          cdWordsBody.innerHTML = `<tr><td colspan="3" class="field-hint">No 32-byte ABI argument words after selector.</td></tr>`;
        } else {
          cdWordsBody.innerHTML = info.words
            .map((w) => `<tr>
              <td class="mono">[${w.index}]</td>
              <td class="mono">${esc(w.hex)}</td>
              <td class="mono">${w.addressGuess ? `address: ${esc(w.addressGuess)}` : `uint256: ${esc(w.uint)}`}</td>
            </tr>`)
            .join("");
        }
      }
    } catch (err) {
      if (cdStatus) {
        cdStatus.className = "status-banner bad";
        cdStatus.textContent = err.message;
      }
    }
  }

  if (chainSel) chainSel.addEventListener("change", applyChainPreset);
  [cdInput, gweiGasEl, nativeUsdEl, extraGasEl].forEach((el) => {
    if (el) el.addEventListener("input", renderCalldata);
  });
  renderCalldata();
}

// --- Polymarket Calculator (/polymarket-calc and /tma) ---
function initPolymarketCalc() {
  const root = $("[data-tool='polymarket-calc']");
  if (!root) return;

  const priceEl = $("#pm-price", root);
  const probEl = $("#pm-prob", root);
  const stakeEl = $("#pm-stake", root);
  const bankEl = $("#pm-bankroll", root);
  const feeEl = $("#pm-fee", root);
  const outStrip = $("#pm-out-strip", root);
  const evBanner = $("#pm-ev-banner", root);
  const shareBtn = $("#pm-share", root);

  if (location.pathname === "/polymarket-calc") {
    const qp = new URLSearchParams(location.search);
    if (qp.has("price") && priceEl) priceEl.value = qp.get("price");
    if (qp.has("prob") && probEl) probEl.value = qp.get("prob");
    if (qp.has("stake") && stakeEl) stakeEl.value = qp.get("stake");
    if (qp.has("bankroll") && bankEl) bankEl.value = qp.get("bankroll");
    if (qp.has("fee") && feeEl) feeEl.value = qp.get("fee");
  }

  function renderSingle() {
    try {
      const res = calculatePolymarket({
        price: priceEl?.value,
        trueProbPct: probEl?.value,
        stakeUsd: stakeEl?.value,
        bankrollUsd: bankEl?.value,
        feeBps: feeEl?.value
      });
      const evCls = res.evUsd >= 0 ? "good" : "bad";
      if (outStrip) {
        outStrip.innerHTML = `
          <div class="stat-cell"><div class="stat-label">Implied Prob / Odds</div><div class="stat-val">${res.impliedProbPct.toFixed(1)}% · ${res.decimalOdds.toFixed(2)}x</div><div class="field-hint mono">American ${esc(res.americanOdds)}</div></div>
          <div class="stat-cell"><div class="stat-label">Edge vs Market</div><div class="stat-val ${evCls}">${res.edgePct >= 0 ? "+" : ""}${res.edgePct.toFixed(2)}%</div><div class="field-hint mono">ROI ${res.roiPct >= 0 ? "+" : ""}${res.roiPct.toFixed(2)}%</div></div>
          <div class="stat-cell"><div class="stat-label">Expected Value (EV)</div><div class="stat-val ${evCls}">${res.evUsd >= 0 ? "+" : ""}${fmtUsd(res.evUsd)}</div><div class="field-hint mono">Win payout ${fmtUsd(res.payoutIfWin)}</div></div>
          <div class="stat-cell"><div class="stat-label">Half-Kelly Stake</div><div class="stat-val amber">${fmtUsd(res.halfKellyUsd)}</div><div class="field-hint mono">${res.halfKellyPct.toFixed(2)}% bankroll (Full ${res.fullKellyPct.toFixed(2)}%)</div></div>
        `;
      }
      if (evBanner) {
        evBanner.className = res.evUsd > 0 ? "status-banner good" : "status-banner bad";
        evBanner.textContent = res.evUsd > 0
          ? `Positive EV setup (+${res.edgePct.toFixed(2)}% edge). Quarter-Kelly: ${fmtUsd(res.quarterKellyUsd)}, Half-Kelly: ${fmtUsd(res.halfKellyUsd)}, Full-Kelly: ${fmtUsd(res.fullKellyUsd)}.`
          : `Negative EV setup (${res.edgePct.toFixed(2)}% edge). Kelly recommends $0.00 allocation at this share price.`;
      }
      if (location.pathname === "/polymarket-calc") {
        const params = new URLSearchParams({
          price: String(priceEl.value),
          prob: String(probEl.value),
          stake: String(stakeEl.value),
          bankroll: String(bankEl.value),
          fee: String(feeEl.value)
        });
        history.replaceState(null, "", `/polymarket-calc?${params.toString()}`);
      }
    } catch (err) {
      if (evBanner) {
        evBanner.className = "status-banner bad";
        evBanner.textContent = err.message;
      }
    }
  }

  [priceEl, probEl, stakeEl, bankEl, feeEl].forEach((el) => {
    if (el) el.addEventListener("input", renderSingle);
  });
  if (shareBtn) shareBtn.addEventListener("click", () => copyText(location.href, shareBtn));
  renderSingle();

  // Multi-outcome arb section (present on /polymarket-calc)
  const arbRows = $("#pm-arb-rows", root);
  const arbStakeEl = $("#pm-arb-stake", root);
  const arbAddBtn = $("#pm-arb-add", root);
  const arbStatus = $("#pm-arb-status", root);
  const arbTable = $("#pm-arb-tbody", root);

  if (arbRows && arbStakeEl && arbStatus && arbTable) {
    function renderArb() {
      const rows = $$("[data-arb-row]", arbRows);
      const outcomes = rows.map((r, idx) => ({
        label: $("[data-arb-label]", r)?.value || `Outcome ${idx + 1}`,
        price: Number($("[data-arb-price]", r)?.value)
      }));
      try {
        const res = calculateMultiOutcomeArb(outcomes, arbStakeEl.value);
        arbStatus.className = res.isArb ? "status-banner good" : "status-banner amber";
        arbStatus.textContent = res.isArb
          ? `ARBITRAGE DETECTED: Sum of shares = ${res.sumProbPct.toFixed(2)}% (${Math.abs(res.overroundPct).toFixed(2)}% discount). Guaranteed profit: +${fmtUsd(res.guaranteedProfit)} (+${res.guaranteedRoiPct.toFixed(2)}% ROI).`
          : `No Dutch-book arb: Sum of shares = ${res.sumProbPct.toFixed(2)}% (+${res.overroundPct.toFixed(2)}% house overround/vig).`;
        arbTable.innerHTML = res.allocations
          .map((a) => `<tr>
            <td>${esc(a.label)}</td>
            <td class="num">$${a.price.toFixed(3)}</td>
            <td class="num">${a.impliedPct.toFixed(2)}%</td>
            <td class="num">${fmtUsd(a.stakeUsd)}</td>
            <td class="num">${a.shares.toFixed(2)}</td>
          </tr>`)
          .join("");
      } catch (err) {
        arbStatus.className = "status-banner bad";
        arbStatus.textContent = err.message;
        arbTable.innerHTML = "";
      }
    }

    arbRows.addEventListener("input", renderArb);
    arbStakeEl.addEventListener("input", renderArb);
    if (arbAddBtn) {
      arbAddBtn.addEventListener("click", () => {
        const count = $$("[data-arb-row]", arbRows).length + 1;
        if (count > 8) return;
        const div = document.createElement("div");
        div.className = "field-grid";
        div.setAttribute("data-arb-row", "");
        div.innerHTML = `<div class="field"><input type="text" data-arb-label value="Outcome ${count}" aria-label="Outcome label"></div>
          <div class="field"><input type="number" step="0.01" min="0.01" max="0.99" data-arb-price value="0.20" aria-label="Outcome share price"></div>`;
        arbRows.appendChild(div);
        renderArb();
      });
    }
    renderArb();
  }
}

// --- Local Dev Utils (/dev-utils) ---
function initDevUtils() {
  const root = $("[data-tool='dev-utils']");
  if (!root) return;

  // JWT
  const jwtIn = $("#du-jwt-in", root);
  const jwtHeader = $("#du-jwt-header", root);
  const jwtPayload = $("#du-jwt-payload", root);
  const jwtStatus = $("#du-jwt-status", root);
  function renderJwt() {
    if (!jwtIn) return;
    try {
      const d = decodeJwtLocal(jwtIn.value);
      if (jwtHeader) jwtHeader.textContent = JSON.stringify(d.header, null, 2);
      if (jwtPayload) jwtPayload.textContent = JSON.stringify(d.payload, null, 2);
      if (jwtStatus) {
        if (d.claims.expIso) {
          jwtStatus.className = d.claims.expired ? "status-banner amber" : "status-banner good";
          jwtStatus.textContent = `Decoded locally (signature not verified). exp: ${d.claims.expIso} (${d.claims.expired ? "expired" : "active"}).`;
        } else {
          jwtStatus.className = "status-banner good";
          jwtStatus.textContent = "Decoded locally (no exp claim present; signature not verified).";
        }
      }
    } catch (err) {
      if (jwtStatus) {
        jwtStatus.className = "status-banner bad";
        jwtStatus.textContent = err.message;
      }
      if (jwtHeader) jwtHeader.textContent = "";
      if (jwtPayload) jwtPayload.textContent = "";
    }
  }
  if (jwtIn) {
    jwtIn.addEventListener("input", renderJwt);
    renderJwt();
  }

  // JSON
  const jsonIn = $("#du-json-in", root);
  const jsonOut = $("#du-json-out", root);
  const jsonStatus = $("#du-json-status", root);
  let jsonMode = "pretty";
  function renderJson() {
    if (!jsonIn) return;
    try {
      const res = formatJsonLocal(jsonIn.value, jsonMode);
      if (jsonOut) jsonOut.textContent = res.output;
      if (jsonStatus) {
        jsonStatus.className = "status-banner good";
        jsonStatus.textContent = `Valid JSON (${jsonMode}) · ${res.bytes.toLocaleString()} bytes`;
      }
    } catch (err) {
      if (jsonStatus) {
        jsonStatus.className = "status-banner bad";
        jsonStatus.textContent = `JSON Parse Error: ${err.message}`;
      }
    }
  }
  $$("[data-json-mode]", root).forEach((btn) => {
    btn.addEventListener("click", () => {
      jsonMode = btn.getAttribute("data-json-mode");
      renderJson();
    });
  });
  const copyJsonBtn = $("#du-json-copy", root);
  if (copyJsonBtn && jsonOut) copyJsonBtn.addEventListener("click", () => copyText(jsonOut.textContent, copyJsonBtn));
  if (jsonIn) {
    jsonIn.addEventListener("input", renderJson);
    renderJson();
  }

  // Base64 & Hex
  const codecIn = $("#du-codec-in", root);
  const b64Out = $("#du-b64-out", root);
  const hexOut = $("#du-hex-out", root);
  const codecErr = $("#du-codec-err", root);
  const encBtn = $("#du-encode-btn", root);
  const decB64Btn = $("#du-dec-b64-btn", root);
  const decHexBtn = $("#du-dec-hex-btn", root);

  function encodeAll() {
    if (!codecIn) return;
    try {
      if (b64Out) b64Out.textContent = base64EncodeUtf8(codecIn.value);
      if (hexOut) hexOut.textContent = hexEncodeUtf8(codecIn.value);
      if (codecErr) {
        codecErr.className = "status-banner good";
        codecErr.textContent = "Encoded UTF-8 text to Base64 and Hex locally.";
      }
    } catch (err) {
      if (codecErr) {
        codecErr.className = "status-banner bad";
        codecErr.textContent = err.message;
      }
    }
  }
  if (encBtn) encBtn.addEventListener("click", encodeAll);
  if (decB64Btn) {
    decB64Btn.addEventListener("click", () => {
      try {
        const decoded = base64DecodeUtf8(codecIn.value);
        if (b64Out) b64Out.textContent = decoded;
        if (hexOut) hexOut.textContent = hexEncodeUtf8(decoded);
        if (codecErr) {
          codecErr.className = "status-banner good";
          codecErr.textContent = "Decoded Base64/Base64URL to UTF-8 text.";
        }
      } catch (err) {
        if (codecErr) {
          codecErr.className = "status-banner bad";
          codecErr.textContent = `Base64 decode failed: ${err.message}`;
        }
      }
    });
  }
  if (decHexBtn) {
    decHexBtn.addEventListener("click", () => {
      try {
        const decoded = hexDecodeUtf8(codecIn.value);
        if (hexOut) hexOut.textContent = decoded;
        if (b64Out) b64Out.textContent = base64EncodeUtf8(decoded);
        if (codecErr) {
          codecErr.className = "status-banner good";
          codecErr.textContent = "Decoded Hex bytes to UTF-8 text.";
        }
      } catch (err) {
        if (codecErr) {
          codecErr.className = "status-banner bad";
          codecErr.textContent = `Hex decode failed: ${err.message}`;
        }
      }
    });
  }
  if (codecIn) {
    codecIn.addEventListener("input", encodeAll);
    encodeAll();
  }

  // Timestamp
  const tsIn = $("#du-ts-in", root);
  const tsNowBtn = $("#du-ts-now", root);
  const tsOut = $("#du-ts-out", root);
  function renderTs() {
    if (!tsIn || !tsOut) return;
    try {
      const r = convertTimestamp(tsIn.value);
      tsOut.innerHTML = `
        <div class="stat-cell"><div class="stat-label">Unix Seconds</div><div class="stat-val">${r.unixSeconds}</div></div>
        <div class="stat-cell"><div class="stat-label">Unix Milliseconds</div><div class="stat-val">${r.unixMillis}</div></div>
        <div class="stat-cell"><div class="stat-label">ISO-8601 (UTC)</div><div class="stat-val">${esc(r.isoUtc)}</div></div>
        <div class="stat-cell"><div class="stat-label">RFC-2822 (UTC)</div><div class="stat-val">${esc(r.rfc2822)}</div></div>
      `;
    } catch (err) {
      tsOut.innerHTML = `<div class="status-banner bad">${esc(err.message)}</div>`;
    }
  }
  if (tsNowBtn && tsIn) {
    tsNowBtn.addEventListener("click", () => {
      tsIn.value = String(Math.floor(Date.now() / 1000));
      renderTs();
    });
  }
  if (tsIn) {
    tsIn.addEventListener("input", renderTs);
    renderTs();
  }
}

// --- Cron & Regex Lab (/cron-regex) ---
function initCronRegex() {
  const root = $("[data-tool='cron-regex']");
  if (!root) return;

  // Cron
  const cronIn = $("#cr-expr", root);
  const cronSummary = $("#cr-summary", root);
  const cronFields = $("#cr-fields", root);
  const cronRuns = $("#cr-runs", root);

  function renderCron() {
    if (!cronIn) return;
    try {
      const res = explainAndScheduleCron(cronIn.value, new Date(), 10);
      if (cronSummary) {
        cronSummary.className = "status-banner good";
        cronSummary.textContent = res.summary;
      }
      if (cronFields) {
        cronFields.innerHTML = res.fields
          .map((f) => `<div class="stat-cell"><div class="stat-label">${esc(f.label)}</div><div class="stat-val">${esc(f.raw)}</div><div class="field-hint">${f.count} value(s)</div></div>`)
          .join("");
      }
      if (cronRuns) {
        cronRuns.innerHTML = res.nextRuns
          .map((iso, i) => `<tr><td class="mono">#${i + 1}</td><td class="mono">${esc(iso)}</td><td class="mono">${esc(new Date(iso).toUTCString())}</td></tr>`)
          .join("");
      }
    } catch (err) {
      if (cronSummary) {
        cronSummary.className = "status-banner bad";
        cronSummary.textContent = err.message;
      }
      if (cronRuns) cronRuns.innerHTML = "";
    }
  }
  if (cronIn) {
    cronIn.addEventListener("input", renderCron);
    renderCron();
  }
  $$("[data-cron-preset]", root).forEach((chip) => {
    chip.addEventListener("click", () => {
      if (cronIn) {
        cronIn.value = chip.getAttribute("data-cron-preset");
        renderCron();
      }
    });
  });

  // Regex
  const rxPat = $("#rx-pattern", root);
  const rxFlags = $("#rx-flags", root);
  const rxText = $("#rx-text", root);
  const rxRep = $("#rx-replace", root);
  const rxStatus = $("#rx-status", root);
  const rxHighlight = $("#rx-highlight", root);
  const rxMatches = $("#rx-matches", root);
  const rxRepOut = $("#rx-replace-out", root);

  function renderRegex() {
    if (!rxPat || !rxText) return;
    try {
      const pattern = rxPat.value;
      const flags = rxFlags?.value || "g";
      const text = rxText.value;
      const rep = rxRep && rxRep.value !== "" ? rxRep.value : null;
      const res = testRegexLocal(pattern, flags, text, rep);
      if (rxStatus) {
        rxStatus.className = "status-banner good";
        rxStatus.textContent = `${res.matches.length} match(es) found with /${pattern}/${flags}`;
      }
      if (rxHighlight) {
        if (!res.matches.length) {
          rxHighlight.textContent = text;
        } else {
          let out = "";
          let cursor = 0;
          res.matches.forEach((m) => {
            if (m.index >= cursor) {
              out += esc(text.slice(cursor, m.index));
              out += `<mark class="rx-hit">${esc(m.match)}</mark>`;
              cursor = m.index + m.match.length;
            }
          });
          out += esc(text.slice(cursor));
          rxHighlight.innerHTML = out;
        }
      }
      if (rxMatches) {
        if (!res.matches.length) {
          rxMatches.innerHTML = `<tr><td colspan="3" class="field-hint">No matches.</td></tr>`;
        } else {
          rxMatches.innerHTML = res.matches
            .slice(0, 50)
            .map((m, i) => `<tr><td class="mono">#${i + 1} @ ${m.index}</td><td class="mono">${esc(m.match)}</td><td class="mono">${m.groups.length ? esc(JSON.stringify(m.groups)) : "—"}</td></tr>`)
            .join("");
        }
      }
      if (rxRepOut) {
        rxRepOut.textContent = res.replaced !== null ? res.replaced : "Enter a replacement template above to preview output.";
      }
    } catch (err) {
      if (rxStatus) {
        rxStatus.className = "status-banner bad";
        rxStatus.textContent = `Regex Error: ${err.message}`;
      }
    }
  }
  [rxPat, rxFlags, rxText, rxRep].forEach((el) => {
    if (el) el.addEventListener("input", renderRegex);
  });
  $$("[data-rx-preset]", root).forEach((chip) => {
    chip.addEventListener("click", () => {
      if (rxPat) rxPat.value = chip.getAttribute("data-rx-preset");
      if (rxFlags) rxFlags.value = chip.getAttribute("data-rx-flags") || "g";
      renderRegex();
    });
  });
  renderRegex();
}

// --- Telegram Mini App (/tma) ---
function initTma(boot) {
  if (!document.body.classList.contains("tma-mode")) return;
  try {
    if (window.Telegram && window.Telegram.WebApp) {
      window.Telegram.WebApp.ready();
      window.Telegram.WebApp.expand();
    }
  } catch {}

  const adBtn = $("#tma-adsgram-btn");
  const adStatus = $("#tma-adsgram-status");
  if (adBtn && boot.adsgramBlockId) {
    adBtn.addEventListener("click", async () => {
      if (!window.Adsgram || typeof window.Adsgram.init !== "function") {
        if (adStatus) adStatus.textContent = "Adsgram SDK available inside Telegram WebApp.";
        return;
      }
      try {
        const controller = window.Adsgram.init({ blockId: String(boot.adsgramBlockId) });
        await controller.show();
        if (adStatus) adStatus.textContent = "Thank you for supporting MoniTools.";
      } catch (err) {
        if (adStatus) adStatus.textContent = err?.description || "Ad closed before completion.";
      }
    });
  }
}

// --- Bootstrap ---
document.addEventListener("DOMContentLoaded", () => {
  const boot = readBootData();
  initTabs(document);
  initSwapWidgets(boot);
  initLlmCalculator(boot);
  initEvmDecoder(boot);
  initPolymarketCalc();
  initDevUtils();
  initCronRegex();
  initTma(boot);
});
