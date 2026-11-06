<script lang="ts">
  import type { Snippet } from "svelte";

  let { media, children }: { media: Snippet; children: Snippet } = $props();
</script>

<section class="relative isolate h-svh min-h-120 overflow-hidden bg-neutral-800 text-cream">
  {@render media()}
  <!-- A scrim over the lowest 38.2%, only as dark as the title needs. -->
  <div class="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_30_24/0.72),rgb(10_30_24/0.18)_38.2%,transparent_61.8%)]"></div>
  <div class="absolute inset-x-0 bottom-0 px-gutter pb-f55">
    <div class="mx-auto max-w-page">
      {@render children()}
    </div>
  </div>
</section>
