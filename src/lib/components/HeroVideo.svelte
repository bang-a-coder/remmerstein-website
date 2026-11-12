<script lang="ts">
  import { MEDIA_URL } from "#lib/config.ts";
</script>

<!--
  Plain markup. static/site.js starts it once the page has loaded and gone quiet, pauses it off-screen,
  and fades it in over the first frame. Without JavaScript the first frame simply stays.

  HLS first: Safari needs Range requests for plain files, and Cloudflare does not answer them.
  Phones get the 720p stream only, everyone else switches between 720p and 1080p as bandwidth allows.
-->
<video data-hero muted loop playsinline preload="none" aria-hidden="true" tabindex="-1" class="absolute inset-0 size-full object-cover">
  <source src={`${MEDIA_URL}/hls/hero-720.m3u8`} type="application/vnd.apple.mpegurl" media="(max-width: 47.99rem)" />
  <source src={`${MEDIA_URL}/hls/hero.m3u8`} type="application/vnd.apple.mpegurl" />
  <source src={`${MEDIA_URL}/hero-720.h264.mp4`} type="video/mp4" media="(max-width: 47.99rem)" />
  <source src={`${MEDIA_URL}/hero-1080.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
  <source src={`${MEDIA_URL}/hero-720.h264.mp4`} type="video/mp4" />
</video>

<style>
  video {
    opacity: 0;
    transition: opacity 300ms;
  }

  video:global([data-playing]) {
    opacity: 1;
  }
</style>
