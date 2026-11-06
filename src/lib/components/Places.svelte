<script lang="ts">
  import type { Picture } from "vite-imagetools";
  import { cn } from "#lib/utils.ts";

  export type Place = { title: string; text: string; image: Picture; alt: string };

  let { squares, wide }: { squares: Place[]; wide: Place[] } = $props();
</script>

<div class="mx-auto grid max-w-gallery gap-5 md:grid-cols-2">
  {#each squares as place (place.title)}
    <article>
      <enhanced:img
        src={place.image}
        alt={place.alt}
        sizes="(min-width: 48rem) 45vw, 100vw"
        class="aspect-square w-full rounded-[5px] object-cover"
      />
      <h3 class="mt-5 text-[2rem]/none tracking-[-0.02em]">{place.title}</h3>
      <p class="mt-2.5 text-base/6">{place.text}</p>
    </article>
  {/each}
</div>

<div class="mx-auto mt-5 flex max-w-gallery flex-col gap-5 md:mt-12.5 md:gap-12.5">
  {#each wide as place, index (place.title)}
    <article class="flex flex-col gap-3.75 md:flex-row md:items-center md:even:flex-row-reverse">
      <div class={cn("shrink-0 md:w-[32.5%]", index % 2 === 1 && "order-last md:order-none")}>
        <h3 class="text-[2rem]/none tracking-[-0.03em]">{place.title}</h3>
        <p class="mt-3.75 text-base/6">{place.text}</p>
      </div>
      <enhanced:img
        src={place.image}
        alt={place.alt}
        sizes="(min-width: 48rem) 66vw, 100vw"
        class="aspect-[3/2] w-full min-w-0 rounded-[20px] object-cover md:aspect-auto md:h-100"
      />
    </article>
  {/each}
</div>
