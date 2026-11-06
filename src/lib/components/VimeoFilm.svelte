<script lang="ts">
  import PlayIcon from "@lucide/svelte/icons/play";
  import poster from "#lib/assets/history/film-poster.jpg?enhanced&w=2000;1200;800;400";

  const VIDEO_ID = "136614160";
  const TITLE = "Filmportret Landgoed Remmerstein";

  // Vimeo only loads once someone chooses to watch, so the page stays fast and free of its cookies.
  let playing = $state(false);
</script>

<figure class="mx-auto max-w-250">
  <div class="relative aspect-video overflow-hidden rounded-[10px] bg-forest">
    {#if playing}
      <iframe
        src={`https://player.vimeo.com/video/${VIDEO_ID}?autoplay=1&dnt=1`}
        title={TITLE}
        allow="autoplay; fullscreen; picture-in-picture"
        allowfullscreen
        class="size-full"
      ></iframe>
    {:else}
      <button
        type="button"
        aria-label={`Film afspelen: ${TITLE}`}
        class="group block size-full cursor-pointer"
        onclick={() => (playing = true)}
      >
        <enhanced:img src={poster} alt="" sizes="(min-width: 64rem) 1000px, 100vw" class="size-full object-cover" />
        <span
          class="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-forest/90 text-white transition-transform duration-300 group-hover:scale-110"
        >
          <PlayIcon size={32} fill="currentColor" class="ml-1" />
        </span>
      </button>
    {/if}
  </div>
  <figcaption class="mt-2 text-right text-sm/6">
    <a href={`https://vimeo.com/${VIDEO_ID}`} class="underline-offset-4 hover:underline">Bekijk op Vimeo</a>
  </figcaption>
</figure>
