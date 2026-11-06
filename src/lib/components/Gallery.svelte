<script lang="ts">
  import type { Picture } from "vite-imagetools";
  import { cn } from "#lib/utils.ts";

  export type Photo = { image: Picture; alt: string; class: string };

  let { photos, class: className }: { photos: Photo[]; class?: string } = $props();
</script>

<div class={cn("mx-auto grid max-w-gallery grid-cols-2 gap-4 md:grid-cols-[repeat(3,minmax(0,1fr))]", className)}>
  {#each photos as photo (photo.image)}
    <enhanced:img
      src={photo.image}
      alt={photo.alt}
      sizes="(min-width: 48rem) 66vw, 100vw"
      class={cn("size-full rounded-[5px] object-cover", photo.class)}
    />
  {/each}
</div>
