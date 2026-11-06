# Landgoed Remmerstein

Website for [landgoedremmerstein.nl](https://landgoedremmerstein.nl/). SvelteKit on Bun with TypeScript, Tailwind and shadcn-svelte. Every page is prerendered to static HTML.

## Development

The code lives on the Mac, but the dev server and all heavy work run on clozet.

```sh
bun run dev              # sync, start the server on clozet, re-sync on save
bun run sync             # sync and make sure the server is up
bun run remote <cmd>     # sync, then run <cmd> in the repo on clozet
```

Dev URL: <http://100.64.0.9:4410> (or `http://clozet:4410`), reachable from any device on the tailnet.

Do not use `clozet.ts.convex.works` in a browser. `convex.works` sends HSTS with `includeSubDomains`, so any browser that has visited it forces HTTPS on that name and fails with `ERR_SSL_PROTOCOL_ERROR`.

Dependencies are only installed on clozet. After adding one, copy `package.json` and `bun.lock` back to the Mac:

```sh
bun run remote "bun add -d <package>"
rsync -az nikitas@100.64.0.9:remmerstein/package.json nikitas@100.64.0.9:remmerstein/bun.lock ./
```

Add shadcn-svelte components the same way, then copy `src/` back before the next sync. Sync deletes anything on clozet that isn't on the Mac.

`typescript` stays on 6.x because SvelteKit 3 needs its JS API, which TypeScript 7 no longer has.

## Content

Page text lives in the page files under `src/routes`. Lists that repeat are in `src/lib/content`: add a news item at the top of `news.ts`.

Photos go in `src/lib/assets` and are imported with `?enhanced&w=2000;1200;800;400`, which generates AVIF and WebP at those widths. Always give them Dutch alt text.

## Testing

Tests run on clozet against a production build, served from `build/` the way a real host would:

```sh
bun run remote "bun --bun run check"
bun run remote "bun --bun run build"
bun run remote "bun tests/serve.ts"                                    # serves on port 4411 while testing

bun run remote "BASE_URL=http://100.64.0.9:4411 bun --bun tests/behaviour.ts"   # menu, form, video, film, reduced motion, no JS
bun run remote "BASE_URL=http://100.64.0.9:4411 bun --bun tests/sweep.ts"       # every page at 10 widths
bun run remote "BASE_URL=http://100.64.0.9:4411 bun --bun tests/compare.ts"     # side by side with the live site
```

`compare.ts --live` refreshes the live screenshots in `tests/output/live`.

## Before launch

- **Hero video:** the files are made with `scripts/encode-video.sh` and are not in git. Upload `hero-1080.av1.mp4`, `hero-1080.h264.mp4` and `hero-720.h264.mp4` to Cloudflare R2 on a custom domain, then point `MEDIA_URL` in `src/lib/config.ts` at it.
- **Contact form:** it currently tells visitors to email instead. Set `ENDPOINT` in `src/lib/contact.ts` once delivery is chosen, and add Turnstile at the same time.
- **Hosting:** `build/` is a static site. The host needs to serve clean URLs, use `404.html` for unknown pages, compress text files, and cache `_app/immutable/` forever.
