#!/usr/bin/env node
/**
 * Static server for Lumen: gzip for text payloads, ETag revalidation for code, long
 * caching for data shards. Dependency-free, mirrors serve.py.
 *
 *   npm start            # http://localhost:12000
 *   PORT=3000 npm start
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const PORT = Number(process.env.PORT || 12000);
const HOST = process.env.HOST || "0.0.0.0";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".mp3": "audio/mpeg",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".apk": "application/vnd.android.package-archive",
};
const COMPRESSIBLE = new Set([".html", ".css", ".js", ".json", ".svg", ".txt", ".webmanifest"]);

function resolveFile(url) {
  const path = decodeURIComponent(new URL(url, "http://x").pathname);
  const target = normalize(join(ROOT, path));
  if (!target.startsWith(ROOT)) return null;
  if (existsSync(target) && statSync(target).isDirectory()) {
    const index = join(target, "index.html");
    return existsSync(index) ? index : null;
  }
  return existsSync(target) ? target : null;
}

const server = createServer((req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end("Method Not Allowed");
    return;
  }

  const requested = new URL(req.url, "http://x").pathname;
  const found = resolveFile(req.url);
  const isRoute = !extname(requested); // /dictionary, /learn -> the shell
  if (!found && !isRoute) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not Found");
    return;
  }

  const file = found ?? join(ROOT, "index.html");
  const ext = extname(file).toLowerCase();
  const stat = statSync(file);
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  const type = TYPES[ext] || "application/octet-stream";
  const gzip = COMPRESSIBLE.has(ext) && /\bgzip\b/.test(req.headers["accept-encoding"] || "");

  // Code and markup must revalidate on every load: a stale core.js next to a fresh
  // index.html is exactly how an app ends up on screen but deaf to clicks.
  const code = ext === ".html" || ext === ".css" || ext === ".js";
  const headers = {
    "Content-Type": type,
    "Cache-Control": code ? "no-cache, must-revalidate" : "public, max-age=604800, immutable",
    "Access-Control-Allow-Origin": "*",
    Vary: "Accept-Encoding",
  };
  headers.ETag = etag;
  headers["Last-Modified"] = stat.mtime.toUTCString();

  if (req.headers["if-none-match"] === etag) {
    res.writeHead(304, { ETag: etag, "Cache-Control": headers["Cache-Control"] }).end();
    return;
  }
  if (gzip) headers["Content-Encoding"] = "gzip";

  res.writeHead(200, headers);
  if (req.method === "HEAD") {
    res.end();
    return;
  }

  const stream = createReadStream(file);
  stream.on("error", () => res.destroy());
  if (gzip) stream.pipe(createGzip({ level: 5 })).pipe(res);
  else stream.pipe(res);
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`\n  Port ${PORT} is already in use.`);
    console.error(`  Lumen may already be running: http://localhost:${PORT}`);
    console.error(`  Or pick another port:  PORT=3000 npm start\n`);
    process.exit(1);
  }
  throw err;
});

server.listen(PORT, HOST, () => {
  console.log(`\n  Lumen — the English studio`);
  console.log(`  http://localhost:${PORT}\n`);
  console.log(`  dictionary · thesaurus · similes · lessons · spelling bee`);
  console.log(`  press Ctrl+C to stop\n`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
