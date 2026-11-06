<script lang="ts">
  import { cn } from "#lib/utils.ts";

  let { facts, inline = false }: { facts: string[]; inline?: boolean } = $props();
</script>

<ul class={cn("flex items-center justify-center text-center text-base/[1.2] tracking-normal", !inline && "flex-wrap gap-y-5.5 md:flex-nowrap")}>
  {#each facts as fact (fact)}
    <li
      class={cn(
        "border-black px-4 whitespace-pre-line md:not-first:border-l",
        inline && "not-first:border-l",
      )}
    >
      {fact}
    </li>
  {/each}
</ul>
