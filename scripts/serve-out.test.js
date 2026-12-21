import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createStaticServer, parseByteRange } from "./serve-out.mjs";

describe("parseByteRange", () => {
  it("parses open, closed, and suffix ranges", () => {
    expect(parseByteRange("bytes=0-9", 100)).toEqual({ start: 0, end: 9 });
    expect(parseByteRange("bytes=10-", 100)).toEqual({ start: 10, end: 99 });
    expect(parseByteRange("bytes=-25", 100)).toEqual({ start: 75, end: 99 });
    expect(parseByteRange("bytes=90-500", 100)).toEqual({ start: 90, end: 99 });
  });

  it("rejects out-of-bounds or malformed ranges", () => {
    expect(parseByteRange("bytes=100-120", 100)).toBe("invalid");
    expect(parseByteRange("bytes=20-10", 100)).toBe("invalid");
    expect(parseByteRange("bytes=-0", 100)).toBe("invalid");
    expect(parseByteRange("bytes=0-1", 0)).toBe("invalid");
  });

  it("ignores absent or multi-range headers", () => {
    expect(parseByteRange(undefined, 100)).toBeNull();
    expect(parseByteRange("bytes=0-1, 2-3", 100)).toBeNull();
  });
});

describe("createStaticServer byte-range support", () => {
  let dir;
  let server;
  let baseUrl;

  beforeAll(async () => {
    dir = mkdtempSync(join(tmpdir(), "ff-serve-out-"));
    writeFileSync(join(dir, "clip.mp4"), "0123456789abcdefghij");
    writeFileSync(join(dir, "404.html"), "missing");
    server = createStaticServer(dir);
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  afterAll(async () => {
    await new Promise((resolve) => server.close(resolve));
    rmSync(dir, { recursive: true, force: true });
  });

  it("advertises Accept-Ranges and Content-Length on 200 responses", async () => {
    const res = await fetch(`${baseUrl}/clip.mp4`);
    expect(res.status).toBe(200);
    expect(res.headers.get("accept-ranges")).toBe("bytes");
    expect(res.headers.get("content-length")).toBe("20");
    expect(await res.text()).toBe("0123456789abcdefghij");
  });

  it("serves 206 Partial Content for valid Range requests", async () => {
    const res = await fetch(`${baseUrl}/clip.mp4`, { headers: { Range: "bytes=4-9" } });
    expect(res.status).toBe(206);
    expect(res.headers.get("accept-ranges")).toBe("bytes");
    expect(res.headers.get("content-range")).toBe("bytes 4-9/20");
    expect(res.headers.get("content-length")).toBe("6");
    expect(await res.text()).toBe("456789");
  });

  it("returns 416 for unsatisfiable Range requests", async () => {
    const res = await fetch(`${baseUrl}/clip.mp4`, { headers: { Range: "bytes=50-60" } });
    expect(res.status).toBe(416);
    expect(res.headers.get("content-range")).toBe("bytes */20");
  });

  it("supports HEAD without a response body", async () => {
    const res = await fetch(`${baseUrl}/clip.mp4`, { method: "HEAD" });
    expect(res.status).toBe(200);
    expect(res.headers.get("content-length")).toBe("20");
    expect(await res.text()).toBe("");
  });
});
