<script lang="ts">
  import { page } from "$app/state";
  import { SITE_URL } from "#lib/config.ts";

  let { title, description }: { title?: string; description: string } = $props();

  const fullTitle = $derived(title ? `${title} | Landgoed Remmerstein` : "Landgoed Remmerstein");
  const url = $derived(`${SITE_URL}${page.url.pathname === "/" ? "/" : page.url.pathname}`);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={url} />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={url} />
  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={`${SITE_URL}/og-image.png`} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={fullTitle} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={`${SITE_URL}/og-image.png`} />
</svelte:head>
