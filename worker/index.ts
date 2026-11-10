// Cloudflare serves the site straight from build/. Only /media/* runs through here (see wrangler.jsonc):
// static assets ignore Range requests, and Safari only plays video from a server that answers them.

declare class FixedLengthStream extends TransformStream<Uint8Array, Uint8Array> {
  constructor(length: number);
}

type Env = { ASSETS: { fetch(request: Request): Promise<Response> } };

const CACHE = "public, max-age=604800";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const asset = await env.ASSETS.fetch(request);
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
    const headers = new Headers(asset.headers);
    headers.set("Accept-Ranges", "bytes");
    if (asset.ok) headers.set("Cache-Control", CACHE);

    if (asset.status !== 200 || !range || !asset.body) return new Response(asset.body, { status: asset.status, headers });

    const size = Number(asset.headers.get("Content-Length")) || (await asset.clone().arrayBuffer()).byteLength;
    const [, from = "", to = ""] = range;
    const start = from === "" ? Math.max(size - Number(to), 0) : Number(from);
    const end = from === "" || to === "" ? size - 1 : Math.min(Number(to), size - 1);

    if (start > end || (from === "" && to === "")) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }

    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    return new Response(slice(asset.body, start, end), { status: 206, headers });
  },
};

// Passes on bytes start to end inclusive, and stops reading the file once it has them.
function slice(body: ReadableStream<Uint8Array>, start: number, end: number) {
  let offset = 0;
  const cut = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      const from = Math.max(start - offset, 0);
      const to = Math.min(end + 1 - offset, chunk.length);
      offset += chunk.length;
      if (from < to) controller.enqueue(chunk.subarray(from, to));
      if (offset > end) controller.terminate();
    },
  });
  return body.pipeThrough(cut).pipeThrough(new FixedLengthStream(end - start + 1));
}
