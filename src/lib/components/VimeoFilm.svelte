<script lang="ts">
  import PlayIcon from "@lucide/svelte/icons/play";
  import poster from "#lib/assets/history/film-poster.jpg?enhanced&w=2000;1600;1200;900;600;400";

  const VIDEO_ID = "136614160";
  const TITLE = "Filmportret Landgoed Remmerstein";

  // Vimeo only loads once someone chooses to watch, so the page stays fast and free of its cookies.
  // static/site.js swaps the poster for the player. Without JavaScript the link opens the film on Vimeo.
</script>

<figure class="mx-auto max-w-gallery">
  <div class="relative aspect-video overflow-hidden rounded-card bg-forest shadow-card">
    <a
      href={`https://vimeo.com/${VIDEO_ID}`}
      data-embed={`https://player.vimeo.com/video/${VIDEO_ID}?autoplay=1&dnt=1`}
      data-title={TITLE}
      data-allow="autoplay; fullscreen; picture-in-picture"
      aria-label={`Film afspelen: ${TITLE}`}
      class="group block size-full"
    >
      <enhanced:img loading="lazy" src={poster} alt="" sizes="(min-width: 64rem) 1000px, 100vw" class="size-full object-cover" />
      <span
        class="absolute top-1/2 left-1/2 flex size-21 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cream/90 text-forest shadow-card backdrop-blur-md transition-colors duration-233 group-hover:bg-cream"
      >
        <PlayIcon size={32} fill="currentColor" class="ml-1" />
      </span>
    </a>
  </div>
  <figcaption class="mt-f8 text-right text-fine text-ink-soft">
    <a href={`https://vimeo.com/${VIDEO_ID}`} class="underline decoration-brass underline-offset-4 transition-colors duration-233 hover:text-forest">Bekijk op Vimeo</a>
  </figcaption>
</figure>

<style>
  /* Answers the tap at once while the player loads. */
  a:global([aria-busy="true"]) span {
    background: var(--color-cream);
    opacity: 0.7;
  }
</style>
