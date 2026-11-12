<script lang="ts">
  import { page } from "$app/state";
  import { NAV_LINKS } from "#lib/config.ts";
</script>

<!--
  The navbar as it was on the Framer site: white, wordmark left, plain grey links beside it.
  The phone menu is a native popover, so it works without JavaScript: the button toggles it,
  Esc and a tap outside close it, and following a link loads the next page.
-->
<header data-site-nav class="fixed inset-x-0 top-0 z-60 flex h-16 items-center border-b border-black/8 bg-white">
  <a href="/" class="pl-2.5 font-display text-xl md:pl-5">Remmerstein</a>

  <nav aria-label="Hoofdmenu" class="ml-9.75 hidden gap-5 md:flex">
    {#each NAV_LINKS as link (link.href)}
      <a
        href={link.href}
        aria-current={page.url.pathname === link.href ? "page" : undefined}
        class="font-ui text-[0.9375rem] leading-[1.875rem] font-medium tracking-[-0.2px] text-[#666] transition-colors duration-233 hover:text-forest aria-[current=page]:text-forest"
      >
        {link.label}
      </a>
    {/each}
  </nav>

  <button type="button" popovertarget="menu" aria-label="Menu" class="relative mr-2.5 ml-auto size-11 md:hidden">
    <span class="bar absolute top-4 left-3 h-0.5 w-5 rounded-full bg-[#999]"></span>
    <span class="bar absolute top-6.75 left-3 h-0.5 w-5 rounded-full bg-[#999]"></span>
  </button>
</header>

<div id="menu" popover class="menu bg-white px-7.5 py-5 md:hidden">
  <nav aria-label="Mobiel menu" class="flex flex-col">
    {#each NAV_LINKS as link (link.href)}
      <a
        href={link.href}
        aria-current={page.url.pathname === link.href ? "page" : undefined}
        class="font-ui text-[2rem]/12 font-semibold tracking-[-0.03em] text-black aria-[current=page]:text-forest"
      >
        {link.label}
      </a>
    {/each}
  </nav>
</div>

<style>
  /* Opens under the bar, full width, with the page left as it is behind it. */
  .menu {
    position: fixed;
    inset: 4rem 0 auto;
    width: 100%;
    max-width: none;
    margin: 0;
    border: 0;
    color: var(--color-ink);
  }

  .menu::backdrop {
    background: transparent;
  }

  .bar {
    transition: transform 233ms var(--ease-gold);
  }

  :global(:root:has(#menu:popover-open)) .bar:first-child {
    transform: translateY(0.3125rem) rotate(45deg);
  }

  :global(:root:has(#menu:popover-open)) .bar:last-child {
    transform: translateY(-0.375rem) rotate(-45deg);
  }
</style>
