#!/usr/bin/env node
/**
 * Deterministic zero-dependency bundler for MoniTools Cloudflare Worker.
 * Inlines src/*.mjs, src/styles.css, and browser client (calculators + client.js)
 * into a single self-contained dist/worker.mjs with zero runtime dependencies.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFile(join(root, p), "utf8");

function stripImports(src) {
  return src.replace(/^import\s[\s\S]*?from\s+["'][^"']+["'];?\n?/gm, "");
}

function stripAllModuleSyntax(src) {
  return stripImports(src)
    .replace(/^export\s+(?=(?:async\s+)?function\b|const\b|let\b|var\b|class\b)/gm, "");
}

const [
  configSrc,
  calculatorsSrc,
  sideshiftSrc,
  relaySrc,
  seoSrc,
  renderSrc,
  workerSrc,
  styleCss,
  clientJs
] = await Promise.all([
  read("src/config.mjs"),
  read("src/calculators.mjs"),
  read("src/sideshift.mjs"),
  read("src/relay.mjs"),
  read("src/seo.mjs"),
  read("src/render.mjs"),
  read("src/worker.mjs"),
  read("src/styles.css"),
  read("src/client.js")
]);

const styleMarker = 'const STYLE_CSS = "__STYLE_CSS__";';
const clientMarker = 'const CLIENT_JS = "__CLIENT_JS__";';
if (!renderSrc.includes(styleMarker) || !renderSrc.includes(clientMarker)) {
  throw new Error("build: STYLE_CSS or CLIENT_JS marker missing in src/render.mjs");
}

const rawClientBundle = [
  "(function () {",
  '"use strict";',
  stripAllModuleSyntax(calculatorsSrc).trim(),
  clientJs.trim(),
  "})();"
].join("\n\n");

const safeClientBundle = rawClientBundle.replace(/<\/script>/gi, "<\\/script>");
const safeStyleCss = styleCss.replace(/<\/style>/gi, "<\\/style>");

const inlinedRender = stripAllModuleSyntax(renderSrc)
  .replace(styleMarker, () => `const STYLE_CSS = ${JSON.stringify(safeStyleCss)};`)
  .replace(clientMarker, () => `const CLIENT_JS = ${JSON.stringify(safeClientBundle)};`);

const workerParts = [
  "// MoniTools — single-file zero-dependency Cloudflare Worker bundle.",
  "// Generated deterministically by scripts/build.mjs.",
  stripAllModuleSyntax(configSrc).trim(),
  stripAllModuleSyntax(sideshiftSrc).trim(),
  stripAllModuleSyntax(relaySrc).trim(),
  stripAllModuleSyntax(seoSrc).trim(),
  inlinedRender.trim(),
  stripImports(workerSrc).trim(),
  ""
];

const out = workerParts.join("\n\n");

// Strict zero-runtime-dependency & Worker-safety audit
if (/^\s*import\s/m.test(out)) {
  throw new Error("build: output contains an import statement");
}
if (/\brequire\s*\(/.test(out)) {
  throw new Error("build: output contains a require() call");
}
if (/\bnode:[a-z]+/.test(out)) {
  throw new Error("build: output references a node:* built-in");
}
if (/\bprocess\./.test(out)) {
  throw new Error("build: output references process.*");
}

const exportsFetch =
  out.includes("export async function fetch(") &&
  out.includes("export default { fetch };");
if (!exportsFetch) {
  throw new Error("build: output must export async function fetch and default { fetch }");
}

await mkdir(join(root, "dist"), { recursive: true });
const bytes = Buffer.from(out, "utf8");
const sha256 = createHash("sha256").update(bytes).digest("hex");
await writeFile(join(root, "dist/worker.mjs"), bytes);

const manifest = {
  name: "moni-tools",
  version: "1.1.0",
  bytes: bytes.length,
  kib: Number((bytes.length / 1024).toFixed(1)),
  sha256,
  exportsFetch,
  zeroRuntimeDependencies: true,
  styleCssBytes: Buffer.byteLength(safeStyleCss, "utf8"),
  clientJsBytes: Buffer.byteLength(safeClientBundle, "utf8")
};
await writeFile(join(root, "dist/manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

console.log(
  `built dist/worker.mjs  ${manifest.bytes} B (${manifest.kib} KiB)  sha256=${sha256.slice(0, 16)}...  exportsFetch=${manifest.exportsFetch}`
);
