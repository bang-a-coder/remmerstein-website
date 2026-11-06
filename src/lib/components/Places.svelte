<script lang="ts">
  import type { Picture } from "vite-imagetools";
  import { cn } from "#lib/utils.ts";

  export type Place = { title: string; text: string; image: Picture; alt: string };

  let { pair, wide }: { pair: Place[]; wide: Place[] } = $props();
</script>

<div class="mx-auto grid max-w-gallery gap-f34 md:grid-cols-2 md:gap-f21">
  {#each pair as place (place.title)}
    <article class="reveal">
      <enhanced:img
        loading="lazy"
        src={place.image}
        alt={place.alt}
        sizes="(min-width: 48rem) 45vw, 100vw"
        class="aspect-[1.618] w-full rounded-image object-cover"
      />
      <h3 class="mt-f21 text-subhead">{place.title}</h3>
      <p class="mt-f8 opacity-85">{place.text}</p>
    </article>
  {/each}
</div>

<div class="mx-auto mt-f55 flex max-w-gallery flex-col gap-f55 md:gap-f89">
  {#each wide as place, index (place.title)}
    <article class={cn("reveal grid items-center gap-f21 md:gap-f55", index % 2 === 0 ? "md:grid-golden-reverse" : "md:grid-golden")}>
      <enhanced:img
        loading="lazy"
        src={place.image}
        alt={place.alt}
        sizes="(min-width: 48rem) 62vw, 100vw"
        class={cn("aspect-[1.618] w-full rounded-image object-cover", index % 2 === 0 && "md:order-last")}
      />
      <div>
        <h3 class="text-subhead">{place.title}</h3>
        <p class="mt-f8 opacity-85">{place.text}</p>
      </div>
    </article>
  {/each}
</div>
