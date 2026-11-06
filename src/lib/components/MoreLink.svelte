<script lang="ts">
  import type { Snippet } from "svelte";
  import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
  import { cn } from "#lib/utils.ts";

  let { href, class: className, children }: { href: string; class?: string; children: Snippet } = $props();
</script>

<a {href} class={cn("group inline-flex items-center gap-f8 eyebrow pointer-coarse:min-h-11", className)}>
  <span class="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-377 ease-gold group-hover:bg-[length:100%_1px]">
    {@render children()}
  </span>
  <ArrowRightIcon size={16} class="transition-transform duration-377 ease-gold group-hover:translate-x-1" />
</a>
