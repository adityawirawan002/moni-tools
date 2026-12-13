#!/usr/bin/env node
/**
 * Local preview server for dist/worker.mjs (not part of production bundle).
 * Usage: PORT=8788 node scripts/serve.mjs
 */
import http from "node:http";
import worker from "../dist/worker.mjs";

const port = Number(process.env.PORT || 8788);
const env = {
  PUBLIC_BASE_URL: process.env.PUBLIC_BASE_URL || `http://127.0.0.1:${port}`,
  PAIR_CACHE_TTL_SECONDS: process.env.PAIR_CACHE_TTL_SECONDS || "30",
  COINS_CACHE_TTL_SECONDS: process.env.COINS_CACHE_TTL_SECONDS || "300",
  SIDESHIFT_AFFILIATE_ID: process.env.SIDESHIFT_AFFILIATE_ID || "",
  SIDESHIFT_SECRET: process.env.SIDESHIFT_SECRET || "",
  ADSGRAM_BLOCK_ID: process.env.ADSGRAM_BLOCK_ID || ""
};

const server = http.createServer(async (req, res) => {
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const request = new Request(`http://127.0.0.1:${port}${req.url}`, {
      method: req.method,
      headers: req.headers,
      body: body && body.length ? body : undefined
    });
    const response = await worker.fetch(request, env, { waitUntil() {} });
    const headers = Object.fromEntries(response.headers.entries());
    res.writeHead(response.status, headers);
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end(`local preview error: ${error?.message || error}`);
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`MoniTools preview listening on http://127.0.0.1:${port}`);
});
