// Serves the static export in out/ the way a static host would: /about finds
// about.html, and byte-range requests return 206 so <video loop> can seek.
// For the owner's phone over LAN and for Lighthouse, which must measure the
// exported files rather than `next dev`.
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve as resolvePath, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

// OUT_DIR lets QA serve a variant of the export (e.g. scripts stripped for the JS-off check).
const defaultRoot = join(import.meta.dirname, "..", process.env.OUT_DIR ?? "out");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".json": "application/json", ".webp": "image/webp", ".png": "image/png",
  ".jpg": "image/jpeg", ".svg": "image/svg+xml", ".mp4": "video/mp4",
  ".woff2": "font/woff2", ".txt": "text/plain", ".ico": "image/x-icon",
};

/** Parse a single HTTP byte range header against a file of `total` bytes. */
export function parseByteRange(header, total) {
  if (!header || typeof header !== "string") return null;
  const match = /^bytes=([^,]+)$/.exec(header.trim());
  if (!match) return null;
  const [rawStart, rawEnd] = match[1].trim().split("-");
  if (rawStart === undefined || rawEnd === undefined) return "invalid";
  if (total <= 0) return "invalid";
  if (rawStart === "") {
    const suffix = Number(rawEnd);
    if (!Number.isInteger(suffix) || suffix <= 0) return "invalid";
    return { start: Math.max(0, total - suffix), end: total - 1 };
  }
  const start = Number(rawStart);
  const end = rawEnd === "" ? total - 1 : Math.min(Number(rawEnd), total - 1);
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 0 || start > end || start >= total) {
    return "invalid";
  }
  return { start, end };
}

async function resolveFile(root, path) {
  for (const candidate of [path, `${path}.html`, join(path, "index.html")]) {
    const s = await stat(candidate).catch(() => null);
    if (s?.isFile()) return { file: candidate, size: s.size };
  }
  return null;
}

export function createStaticServer(root = defaultRoot) {
  return createServer(async (req, res) => {
    let path;
    try {
      path = normalize(join(root, decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname)));
    } catch {
      return res.writeHead(400).end();
    }
    // Prefix check on root + separator: a bare startsWith(root) also admits a
    // sibling such as out-old/. This server listens on the LAN.
    if (path !== root && !path.startsWith(root + sep)) return res.writeHead(403).end();

    const found = await resolveFile(root, path);
    const fallbackFile = join(root, "404.html");
    const fallbackStat = found ? null : await stat(fallbackFile).catch(() => null);
    const hit = found ?? (fallbackStat?.isFile() ? { file: fallbackFile, size: fallbackStat.size } : null);
    if (!hit) return res.writeHead(404).end("Not found");

    const { file, size } = hit;
    const is404 = !found && !path.endsWith("404");
    const contentType = file.endsWith("opengraph-image")
      ? "image/jpeg"
      : (types[extname(file)] ?? "application/octet-stream");
    const cacheHeaders = file.includes(`${sep}_next${sep}static${sep}`)
      ? { "cache-control": "public, max-age=31536000, immutable" }
      : {};
    const headOnly = req.method === "HEAD";

    // Byte-range responses (206) let browsers seek and cleanly loop <video> assets.
    const range = !is404 ? parseByteRange(req.headers.range, size) : null;
    if (range === "invalid") {
      return res.writeHead(416, { "content-range": `bytes */${size}` }).end();
    }
    if (range) {
      res.writeHead(206, {
        "content-type": contentType,
        "accept-ranges": "bytes",
        "content-range": `bytes ${range.start}-${range.end}/${size}`,
        "content-length": range.end - range.start + 1,
        ...cacheHeaders,
      });
      if (headOnly) return res.end();
      const stream = createReadStream(file, range);
      stream.on("error", () => res.destroy());
      res.on("close", () => stream.destroy());
      return stream.pipe(res);
    }

    // Compress text and cache hashed assets as any static host does, so
    // Lighthouse measures the site as it will be served, not this script.
    const text = /\.(html|js|css|json|svg|txt)$/.test(file);
    const gzip = text && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "");
    if (gzip) {
      const body = await readFile(file).catch(() => null);
      if (!body) return res.writeHead(404).end("Not found");
      const zipped = gzipSync(body);
      res.writeHead(is404 ? 404 : 200, {
        "content-type": contentType,
        "content-encoding": "gzip",
        vary: "accept-encoding",
        "content-length": zipped.byteLength,
        ...cacheHeaders,
      });
      return res.end(headOnly ? undefined : zipped);
    }

    res.writeHead(is404 ? 404 : 200, {
      "content-type": contentType,
      "accept-ranges": "bytes",
      "content-length": size,
      ...cacheHeaders,
    });
    if (headOnly) return res.end();
    const stream = createReadStream(file);
    stream.on("error", () => res.destroy());
    res.on("close", () => stream.destroy());
    stream.pipe(res);
  });
}

if (process.argv[1] && pathToFileURL(resolvePath(process.argv[1])).href === import.meta.url) {
  createStaticServer(defaultRoot).listen(port, "0.0.0.0", () => {
    console.log(`out/ on http://localhost:${port}`);
  });
}
