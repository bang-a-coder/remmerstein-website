<script lang="ts">
  import { Button } from "#lib/components/ui/button/index.ts";
</script>

<!-- Prerendered to 404.html, which Cloudflare serves with a 404 status for any unknown address. -->
<svelte:head>
  <title>Pagina niet gevonden | Landgoed Remmerstein</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<section class="flex min-h-[61.8svh] flex-col items-center justify-center gap-f21 bg-forest px-gutter pt-[calc(4rem+var(--spacing-f55))] pb-f89 text-center text-cream">
  <h1 class="text-display">404 - De route even kwijt?</h1>
  <p class="max-w-column text-lead text-cream/85">Dat kan de beste overkomen. Laten we samen de weg terugvinden.</p>
  <Button href="/" variant="outline" size="pill" class="mt-f8 hover:bg-cream/10">Naar de homepage</Button>
</section>
