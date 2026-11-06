<script lang="ts">
  import { page } from "$app/state";
  import { Button } from "#lib/components/ui/button/index.ts";
</script>

<svelte:head>
  <title>{page.status === 404 ? "Pagina niet gevonden" : "Er ging iets mis"} | Landgoed Remmerstein</title>
</svelte:head>

<section class="flex min-h-[calc(100svh-25rem)] flex-col items-center justify-center gap-6 bg-forest px-5 pt-34 pb-20 text-center text-white">
  {#if page.status === 404}
    <h1 class="text-display">404 - De route even kwijt?</h1>
    <p class="max-w-3xl text-3xl/[1.5]">Dat kan de beste overkomen. Laten we samen de weg terugvinden.</p>
  {:else}
    <h1 class="text-display">Er ging iets mis</h1>
    <p class="max-w-3xl text-3xl/[1.5]">Probeer het later nog eens, of ga terug naar de homepage.</p>
  {/if}
  <Button href="/" variant="outline" class="mt-2 h-10 w-60 rounded-full border-white font-ui text-sm font-semibold tracking-normal text-white hover:bg-white/10">
    Naar de homepage
  </Button>
</section>
