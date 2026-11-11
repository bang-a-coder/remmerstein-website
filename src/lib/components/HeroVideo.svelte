<script lang="ts">
  import { MEDIA_URL } from "#lib/config.ts";

  let video: HTMLVideoElement;
  let playing = $state(false);

  $effect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (calm || saveData) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  });
</script>

<video
  bind:this={video}
  muted
  loop
  playsinline
  preload="none"
  aria-hidden="true"
  tabindex="-1"
  class="absolute inset-0 size-full object-cover transition-opacity duration-300"
  class:opacity-0={!playing}
  onplaying={() => (playing = true)}
>
  <!-- HLS first: Safari needs Range requests for plain files, and Cloudflare does not answer them. -->
  <source src={`${MEDIA_URL}/hls/hero.m3u8`} type="application/vnd.apple.mpegurl" />
  <source src={`${MEDIA_URL}/hero-1080.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
  <source src={`${MEDIA_URL}/hero-720.h264.mp4`} type="video/mp4" />
</video>
