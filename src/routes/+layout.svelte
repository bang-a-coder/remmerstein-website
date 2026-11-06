<script lang="ts">
  import "./layout.css";
  import cinzel from "@fontsource-variable/cinzel/files/cinzel-latin-wght-normal.woff2?url";
  import { onNavigate } from "$app/navigation";
  import Footer from "#lib/components/Footer.svelte";
  import Nav from "#lib/components/Nav.svelte";

  let { children } = $props();

  onNavigate((navigation) => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) return;

    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
</script>

<svelte:head>
  <link rel="icon" href="/favicon.png" />
  <link rel="preload" href={cinzel} as="font" type="font/woff2" crossorigin="anonymous" />
  <link rel="preload" href="/fonts/urlaub-grotesk.woff2" as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<Nav />
<main>
  {@render children()}
</main>
<Footer />
