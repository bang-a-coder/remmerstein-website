<script lang="ts">
  import { cn } from "#lib/utils.ts";

  let { facts, inline = false }: { facts: string[]; inline?: boolean } = $props();
</script>

<ul
  class={cn(
    "flex items-center justify-center text-center text-[clamp(0.8rem,4.1vw,1rem)]/[1.2] tracking-normal",
    !inline && "flex-wrap gap-y-5.5 lg:flex-nowrap",
  )}
>
  {#each facts as fact (fact)}
    <li
      class={cn(
        "border-black px-3 whitespace-pre-line lg:not-first:border-l lg:px-4",
        inline && "not-first:border-l",
      )}
    >
      {fact}
    </li>
  {/each}
</ul>
