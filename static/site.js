// The only script most pages load. Everything here is an enhancement: without it the pages still work.

// The hero video waits until the page has loaded and gone quiet, plays only while on screen,
// and fades in over the first frame that is already showing. It stays off for reduced motion and slow or metered connections.
const video = document.querySelector("video[data-hero]");
if (video) {
  const connection = navigator.connection;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const slow = connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? "");
  if (!calm && !slow) {
    const start = () => {
      video.addEventListener("playing", () => video.setAttribute("data-playing", ""), { once: true });
      new IntersectionObserver(([entry]) => (entry.isIntersecting ? video.play().catch(() => {}) : video.pause())).observe(video);
    };
    const idle = () => (window.requestIdleCallback ? requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 300));
    if (document.readyState === "complete") idle();
    else addEventListener("load", idle, { once: true });
  }
}

// Embeds (the Vimeo film) load only when someone asks for them. The link underneath works without this.
for (const link of document.querySelectorAll("[data-embed]")) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    link.setAttribute("aria-busy", "true");
    // Let the tap show first, then build the player in the next frame.
    requestAnimationFrame(() =>
      setTimeout(() => {
        const frame = document.createElement("iframe");
        frame.src = link.dataset.embed;
        frame.title = link.dataset.title ?? "";
        frame.allow = link.dataset.allow ?? "";
        frame.allowFullscreen = true;
        frame.style.cssText = "width:100%;height:100%;border:0";
        link.replaceWith(frame);
      }),
    );
  });
}

// Coming back to a page from the back/forward cache, the phone menu should be closed.
addEventListener("pageshow", () => {
  const menu = document.getElementById("menu");
  if (menu?.matches(":popover-open")) menu.hidePopover();
});
