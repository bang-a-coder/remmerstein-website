<script lang="ts">
  import type { Snippet } from "svelte";

  import { cn } from "#lib/utils.ts";

  let { media, children, class: className }: { media: Snippet; children: Snippet; class?: string } = $props();
</script>

<section class="relative isolate h-svh min-h-120 overflow-hidden bg-neutral-800 text-white">
  {@render media()}
  <div class="absolute inset-0 bg-[radial-gradient(50%_50%,transparent,rgb(0_0_0/0.45))]"></div>
  <div class={cn("absolute inset-x-0 bottom-0", className ?? "px-gutter pb-gutter")}>
    {@render children()}
  </div>
</section>
