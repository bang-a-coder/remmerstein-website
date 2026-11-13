# Landgoed Remmerstein

Website for [landgoedremmerstein.nl](https://landgoedremmerstein.nl/). SvelteKit on Bun with TypeScript, Tailwind and shadcn-svelte. Every page is prerendered to static HTML, and only `/contact` runs Svelte in the browser, for its form. The other pages load just `static/site.js` (hero video, film embed). The phone menu is a native popover, page changes are CSS view transitions, and Chrome prerenders the next page via speculation rules in `src/app.html`.

## Development

The code lives on the Mac, but the servers and all heavy work run on clozet.

```sh
bun run preview          # sync and build. Open http://100.64.0.9:4410
bun run dev              # Vite with live reload on port 4411, re-syncing on save
bun run sync             # sync only
bun run remote <cmd>     # sync, then run <cmd> in the repo on clozet
bun run pull             # copy clozet's build/ to the Mac
bun run deploy           # upload build/ to Cloudflare, from wherever you run it
```

The preview is the real production build, so it shows true loading speed. Use `dev` only for live reload: it generates images on demand and feels much slower than the real site.

Both work from any device on the tailnet, by IP or as `http://clozet:<port>`. Do not use `clozet.ts.convex.works` in a browser. `convex.works` sends HSTS with `includeSubDomains`, so any browser that has visited it forces HTTPS on that name and fails with `ERR_SSL_PROTOCOL_ERROR`.

Dependencies are only installed on clozet. After adding one, copy `package.json` and `bun.lock` back to the Mac:

```sh
bun run remote "bun add -d <package>"
rsync -az nikitas@100.64.0.9:remmerstein/package.json nikitas@100.64.0.9:remmerstein/bun.lock ./
```

Add shadcn-svelte components the same way, then copy `src/` back before the next sync. Sync deletes anything on clozet that isn't on the Mac.

`typescript` stays on 6.x because SvelteKit 3 needs its JS API, which TypeScript 7 no longer has.

## Design system

Everything is defined in `src/routes/layout.css`. Use the tokens rather than one-off values.

- **Type:** a golden scale where each step is √φ (1.272) above the last, so two steps make φ: `text-fine`, `body`, `lead`, `title`, `subhead`, `heading`, `display`, `hero`. All sizes are fluid. Body line height is 1.618.
- **Spacing:** Fibonacci only, named by pixel value: `f5`, `f8`, `f13`, `f21`, `f34`, `f55`, `f89`, `f144`. Sections use `py-section`, and every edge uses `px-gutter`.
- **Layout:** `grid-golden` and `grid-golden-reverse` split a row 61.8 / 38.2. Galleries use a 13-column Fibonacci grid. Long text stays in `column`, about 65 characters wide.
- **Colour:** 60-30-10. Cream carries the page, forest the weight, brass the detail. Use `brass` on light backgrounds and `brass-light` on dark ones, which both pass AA.
- **Shape:** `rounded-card` (13px) outside, `rounded-image` (8px) inside, `shadow-card` for depth, and hairlines at `forest/13` rather than solid lines.
- **Motion:** almost none, on purpose. Colour changes use `ease-gold` at 233ms. Nothing moves, lifts, zooms or rises in. The one scroll effect is the timeline on Over ons, which brightens in place.
- **Details:** `label` for small sentence-case labels above titles (no all-caps, no wide tracking), `dropcap` to open a long read.

New custom tokens must also be added to `src/lib/utils.ts`. Otherwise `tailwind-merge` treats a size like `text-fine` as a colour and silently removes the real colour class next to it.

## Content

Page text lives in the page files under `src/routes`. Lists that repeat are in `src/lib/content`: add a news item at the top of `news.ts`.

Photos go in `src/lib/assets` and are imported with `?enhanced&w=2000;1200;800;400`, which generates AVIF and WebP at those widths. Always give them Dutch alt text.

## Testing

Tests run on clozet against the preview, so run `bun run preview` first:

```sh
bun run remote "bun --bun run check"
bun run remote "bun --bun tests/behaviour.ts"   # menu, form, video, film, reduced motion, no JS
bun run remote "bun --bun tests/sweep.ts"       # every page at 10 widths
bun run remote "bun --bun tests/compare.ts"     # before and after against the old Framer site
```

`compare.ts --live` refreshes the live screenshots in `tests/output/live`.

## Hosting

Cloudflare Pages on the free plan, configured in `wrangler.jsonc`. Live at https://www.landgoedremmerstein.nl, also at https://landgoedremmerstein.pages.dev. Cloudflare serves `build/` with clean URLs, `404.html` and compression. `static/_headers` sets caching.

The domain and its DNS stay at Argeweb, the way Framer had it, so mail and everything else there is untouched. Two records point at the site:

- `www` is a CNAME to `landgoedremmerstein.pages.dev`.
- The bare domain is an A record to the client's Argeweb hosting (Plesk, `92.63.174.221`). Its `httpdocs/.htaccess` sends every request on to www with a 301, keeping the path. Cloudflare's free plan can't take a bare domain whose DNS is elsewhere, and moving the DNS to Cloudflare is blocked by Argeweb's DNSSEC.

The contact form posts to `functions/api/contact.ts`, a Pages Function. It first saves the message in the KV store `landgoedremmerstein-contact` (Cloudflare dashboard, Storage & databases, KV), then asks `contact.php` on that same Argeweb hosting to mail it to info@landgoedremmerstein.nl. A message whose mail failed is saved with `mailed: false`, and the visitor is asked to email instead. `contact.php` and `.htaccess` live in `argeweb/` and are uploaded to `httpdocs` through Plesk's File Manager. Plesk's mail service for the domain is set to "Disabled for incoming mail", so the mail goes out through Argeweb's relay (which the domain's SPF covers) to Outlook, rather than to the unused Plesk mailboxes.

Two Cloudflare limits shape the hero video. Files over 25 MiB are rejected, and Range requests are ignored, which Safari needs to play a plain video file. So `scripts/encode-video.sh` makes HLS for Safari (small segments it fetches whole) and a fixed-bitrate AV1 file for other browsers. A Worker that sliced ranges itself hit the free plan's 10 ms CPU limit.

The video files are not in git. They live in `static/media` on clozet and reach `build/` there.

To deploy from the Mac, in the repo so the function goes along, signed in to the personal Cloudflare account:

```sh
bun run preview          # build on clozet
bun run pull             # copy build/ to the Mac
bun run deploy
```

Cloudflare sign-ins stay on the Mac, not on clozet.
