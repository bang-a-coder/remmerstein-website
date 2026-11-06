<script lang="ts">
  import { page } from "$app/state";
  import { Button } from "#lib/components/ui/button/index.ts";
  import * as Sheet from "#lib/components/ui/sheet/index.ts";
  import { NAV_LINKS } from "#lib/config.ts";
  import { cn } from "#lib/utils.ts";

  const links = NAV_LINKS.filter((link) => link.href !== "/contact");

  let open = $state(false);
</script>

<header data-site-nav class="fixed inset-x-0 top-0 z-60 h-16 border-b border-forest/13 bg-cream/95 px-gutter backdrop-blur-xl">
  <div class="mx-auto flex h-full max-w-page items-center justify-between">
    <a href="/" class="font-display text-lead font-medium tracking-[0.02em]" onclick={() => (open = false)}>Remmerstein</a>

    <nav aria-label="Hoofdmenu" class="hidden items-center gap-f34 md:flex">
      {#each links as link (link.href)}
        <a
          href={link.href}
          aria-current={page.url.pathname === link.href ? "page" : undefined}
          class="relative font-ui text-fine font-medium tracking-[0.01em] text-ink-soft transition-colors duration-233 ease-gold after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-377 after:ease-gold hover:text-forest hover:after:scale-x-100 aria-[current=page]:text-forest aria-[current=page]:after:scale-x-100"
        >
          {link.label}
        </a>
      {/each}
      <Button href="/contact" size="pill" aria-current={page.url.pathname === "/contact" ? "page" : undefined}>Contact</Button>
    </nav>

    <Sheet.Root bind:open>
      <Sheet.Trigger aria-label={open ? "Menu sluiten" : "Menu openen"} class="relative -mr-3 size-11 md:hidden">
        <span
          class={cn(
            "absolute top-4 left-3 h-0.5 w-5 rounded-full bg-forest transition-transform duration-377 ease-gold",
            open && "translate-y-1.25 rotate-45",
          )}
        ></span>
        <span
          class={cn(
            "absolute top-6.75 left-3 h-0.5 w-5 rounded-full bg-forest transition-transform duration-377 ease-gold",
            open && "-translate-y-1.5 -rotate-45",
          )}
        ></span>
      </Sheet.Trigger>

      <Sheet.Content side="top" showCloseButton={false} class="gap-0 border-none px-gutter py-f21 shadow-none data-[side=top]:top-16">
        <Sheet.Title class="sr-only">Menu</Sheet.Title>
        <nav aria-label="Mobiel menu" class="flex flex-col">
          {#each NAV_LINKS as link (link.href)}
            <a
              href={link.href}
              aria-current={page.url.pathname === link.href ? "page" : undefined}
              class="border-b border-forest/13 py-f13 font-display text-subhead last:border-none aria-[current=page]:text-brass"
              onclick={() => (open = false)}
            >
              {link.label}
            </a>
          {/each}
        </nav>
      </Sheet.Content>
    </Sheet.Root>
  </div>
</header>
