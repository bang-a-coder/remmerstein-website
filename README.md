# Landgoed Remmerstein

[www.landgoedremmerstein.nl](https://www.landgoedremmerstein.nl/) is a SvelteKit site hosted on Cloudflare Pages.

## Preview the site

Connect to Tailscale and open the project folder on the Mac. Both commands copy your files to `clozet` and run the site there.

- `bun run dev` — open [the development site](http://100.64.0.9:4411). It reloads when you save.
- `bun run preview` — open [the production build](http://100.64.0.9:4410). Use this to check speed and layout before publishing.

**Edit on the Mac.** Each sync can delete code that exists only on `clozet`.

## Make changes

- **Pages:** Edit the text in `src/routes/`.
- **News and events:** Edit `news.ts` or `events.ts` in `src/lib/content/`. Put new stories at the top.
- **Photos:** Add them to `src/lib/assets/`. Import them with `?enhanced&w=2000;1200;800;400` and write the alt text in Dutch.
- **Styles:** Reuse the colours, sizes and spacing in `src/routes/layout.css`. If you add new sizes, register them in `src/lib/utils.ts` too.
- **Homepage video:** Run `scripts/encode-video.sh` on `clozet`. The video files stay in `static/media/` there, outside Git.

Install packages on `clozet` only. Keep TypeScript on version 6. To add a development package, replace `package-name` below:

```sh
bun run remote "bun add -d package-name"
rsync -az nikitas@100.64.0.9:remmerstein/package.json nikitas@100.64.0.9:remmerstein/bun.lock ./
```

If you add a shadcn-svelte component, copy the changed files in `src/` back to the Mac too.

## Test

Build a fresh preview, then run the checks:

```sh
bun run preview
bun run remote "bun --bun run check"           # Check Svelte and TypeScript
bun run remote "bun --bun tests/behaviour.ts"  # Test the menu, form and videos
bun run remote "bun --bun tests/sweep.ts"      # Check pages at 10 screen widths
bun run remote "bun --bun tests/compare.ts"    # Compare with saved screenshots
```

Add `--live` after `compare.ts` to replace the saved screenshots with new ones from the live site.

## Publish

Sign in to Cloudflare on the Mac, not on `clozet`. Run these commands from the project folder:

```sh
bun run preview  # Build on clozet
bun run pull     # Copy the build to the Mac
bun run deploy   # Publish the site and contact form to Cloudflare Pages
```

## Hosting and email

Argeweb manages DNS. `www` points to `landgoedremmerstein.pages.dev`. Links without `www` redirect to the same page on `www`.

The contact form saves each message in Cloudflare KV under `landgoedremmerstein-contact`. Argeweb then emails it to info@landgoedremmerstein.nl.

If sending fails, the form asks the visitor to email instead. Look for messages marked `mailed: false` in KV.

Cloudflare does not publish the Argeweb files. If you change `argeweb/contact.php` or `argeweb/.htaccess`, upload the changed file to `httpdocs/` in Plesk. Keep incoming mail disabled in Plesk so messages go to Outlook.
