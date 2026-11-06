<script lang="ts" module>
  import type { Picture } from "vite-imagetools";

  // A 13-column Fibonacci grid: 8 + 5 splits a row at the golden section, 4 + 5 + 4 keeps it symmetrical.
  const SPANS = {
    4: "col-span-2 aspect-[1.618] md:col-span-4 md:aspect-auto md:h-[clamp(9rem,21vw,17rem)]",
    5: "aspect-square md:col-span-5 md:aspect-auto md:h-[clamp(13rem,30vw,28rem)]",
    8: "aspect-square md:col-span-8 md:aspect-auto md:h-[clamp(13rem,30vw,28rem)]",
    13: "col-span-2 aspect-[1.618] md:col-span-13 md:aspect-auto md:h-[clamp(13rem,30vw,28rem)]",
    middle: "col-span-2 aspect-[1.618] md:col-span-5 md:aspect-auto md:h-[clamp(9rem,21vw,17rem)]",
  };

  export type Photo = { image: Picture; alt: string; span: keyof typeof SPANS; class?: string };
</script>

<script lang="ts">
  import { cn } from "#lib/utils.ts";

  let { photos, class: className }: { photos: Photo[]; class?: string } = $props();
</script>

<div class={cn("mx-auto grid max-w-gallery grid-cols-2 gap-f8 md:grid-cols-13 md:gap-f13", className)}>
  {#each photos as photo (photo.image)}
    <enhanced:img
      loading="lazy"
      src={photo.image}
      alt={photo.alt}
      sizes="(min-width: 48rem) 66vw, 100vw"
      class={cn("reveal size-full rounded-image object-cover", SPANS[photo.span], photo.class)}
    />
  {/each}
</div>
