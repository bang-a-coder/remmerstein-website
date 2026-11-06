<script lang="ts">
  import { page } from "$app/state";
  import { Button } from "#lib/components/ui/button/index.ts";
</script>

<svelte:head>
  <title>{page.status === 404 ? "Pagina niet gevonden" : "Er ging iets mis"} | Landgoed Remmerstein</title>
</svelte:head>

<section class="flex min-h-[61.8svh] flex-col items-center justify-center gap-f21 bg-forest px-gutter pt-[calc(4rem+var(--spacing-f55))] pb-f89 text-center text-cream">
  {#if page.status === 404}
    <h1 class="text-display">404 - De route even kwijt?</h1>
    <p class="max-w-column text-lead text-cream/85">Dat kan de beste overkomen. Laten we samen de weg terugvinden.</p>
  {:else}
    <h1 class="text-display">Er ging iets mis</h1>
    <p class="max-w-column text-lead text-cream/85">Probeer het later nog eens, of ga terug naar de homepage.</p>
  {/if}
  <Button href="/" variant="outline" size="pill" class="mt-f8 hover:bg-cream/10">
    Naar de homepage
  </Button>
</section>
