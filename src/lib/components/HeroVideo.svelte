<script lang="ts">
  import { MEDIA_URL } from "#lib/config.ts";

  let video: HTMLVideoElement;
  let playing = $state(false);

  type Connection = { saveData?: boolean; effectiveType?: string };

  $effect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const slow = connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? "");
    if (calm || slow) return;

    // The first frame is already on screen, so the video waits until the page has loaded and gone quiet.
    let observer: IntersectionObserver | undefined;
    let gone = false;
    const start = () => {
      if (gone) return;
      observer = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) video.play().catch(() => {});
        else video.pause();
      });
      observer.observe(video);
    };
    const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 300));
    if (document.readyState === "complete") idle();
    else addEventListener("load", idle, { once: true });

    return () => {
      gone = true;
      removeEventListener("load", idle);
      observer?.disconnect();
    };
  });
</script>

<!--
  HLS first: Safari needs Range requests for plain files, and Cloudflare does not answer them.
  Phones get the 720p stream only, everyone else switches between 720p and 1080p as bandwidth allows.
-->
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
  <source src={`${MEDIA_URL}/hls/hero-720.m3u8`} type="application/vnd.apple.mpegurl" media="(max-width: 47.99rem)" />
  <source src={`${MEDIA_URL}/hls/hero.m3u8`} type="application/vnd.apple.mpegurl" />
  <source src={`${MEDIA_URL}/hero-720.h264.mp4`} type="video/mp4" media="(max-width: 47.99rem)" />
  <source src={`${MEDIA_URL}/hero-1080.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
  <source src={`${MEDIA_URL}/hero-720.h264.mp4`} type="video/mp4" />
</video>
