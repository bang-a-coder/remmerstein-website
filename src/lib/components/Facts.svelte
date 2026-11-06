<script lang="ts">
  let { facts, stacked = false }: { facts: string[]; stacked?: boolean } = $props();
</script>

{#if stacked}
  <ul class="divide-y divide-forest/13 border-y border-forest/13 font-ui text-fine text-ink-soft">
    {#each facts as fact (fact)}
      <li class="py-f8">{fact.replace("\n", " ")}</li>
    {/each}
  </ul>
{:else}
  <ul class="flex items-center justify-center text-center font-ui text-[clamp(0.72rem,3.4vw,0.875rem)]/normal text-ink-soft">
    {#each facts as fact (fact)}
      <li class="border-forest/21 px-f13 whitespace-pre-line not-first:border-l md:px-f21">{fact}</li>
    {/each}
  </ul>
{/if}
