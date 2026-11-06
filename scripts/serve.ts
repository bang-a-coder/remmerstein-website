/// <reference types="bun" />
// The preview server: serves build/ the way a static host will, with clean URLs, the real 404 page,
// compression, long caching for hashed files, and range requests for video.
// Runs on clozet. `bun run preview` builds the site and starts this if it isn't running.
const ROOT = new URL("../build", import.meta.url).pathname;
const PORT = 4410;
const COMPRESSIBLE = /text|javascript|json|svg|xml/;

async function find(pathname: string) {
  const candidates = pathname === "/" ? ["/index.html"] : [pathname, `${pathname}.html`];
  for (const candidate of candidates) {
    const file = Bun.file(ROOT + candidate);
    if (await file.exists()) return file;
  }
}

async function respond(file: Bun.BunFile, request: Request, status = 200) {
  const headers = new Headers({ "Content-Type": file.type, "Accept-Ranges": "bytes" });
  if (new URL(request.url).pathname.startsWith("/_app/immutable/")) {
    headers.set("Cache-Control", "public, max-age=31536000, immutable");
  }

  const range = request.headers.get("range")?.match(/bytes=(\d+)-(\d*)/);
  if (range) {
    const start = Number(range[1]);
    const end = range[2] ? Number(range[2]) : file.size - 1;
    headers.set("Content-Range", `bytes ${start}-${end}/${file.size}`);
    return new Response(file.slice(start, end + 1), { status: 206, headers });
  }

  if (COMPRESSIBLE.test(file.type) && request.headers.get("accept-encoding")?.includes("gzip")) {
    headers.set("Content-Encoding", "gzip");
    return new Response(Bun.gzipSync(await file.bytes()), { status, headers });
  }
  return new Response(file, { status, headers });
}

Bun.serve({
  hostname: "100.64.0.9",
  port: PORT,
  async fetch(request: Request) {
    const file = await find(decodeURIComponent(new URL(request.url).pathname));
    return file ? respond(file, request) : respond(Bun.file(`${ROOT}/404.html`), request, 404);
  },
});

console.log(`serving build/ on port ${PORT}`);
