# Landgoed Remmerstein

Website for [landgoedremmerstein.nl](https://landgoedremmerstein.nl/). SvelteKit on Bun with TypeScript, Tailwind and shadcn-svelte. Every page is prerendered to static HTML.

## Development

The code lives on the Mac, but the dev server and all heavy work run on clozet.

```sh
bun run dev              # sync, start the server on clozet, re-sync on save
bun run sync             # sync and make sure the server is up
bun run remote <cmd>     # sync, then run <cmd> in the repo on clozet
```

Dev URL: <http://clozet.ts.convex.works:4410>, reachable from any device on the tailnet.

Dependencies are only installed on clozet. After adding one, copy `package.json` and `bun.lock` back to the Mac:

```sh
bun run remote "bun add -d <package>"
rsync -az nikitas@100.64.0.9:remmerstein/package.json nikitas@100.64.0.9:remmerstein/bun.lock ./
```

Add shadcn-svelte components the same way, then copy `src/` back before the next sync. Sync deletes anything on clozet that isn't on the Mac.

`typescript` stays on 6.x because SvelteKit 3 needs its JS API, which TypeScript 7 no longer has.
