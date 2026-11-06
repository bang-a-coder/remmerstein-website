<script lang="ts">
  import { page } from "$app/state";
  import { NAV_LINKS } from "#lib/config.ts";
  import { cn } from "#lib/utils.ts";
  import * as Sheet from "#lib/components/ui/sheet/index.ts";

  let open = $state(false);
</script>

<header data-site-nav class="fixed inset-x-0 top-0 z-60 flex h-16 items-center border-b border-black/8 bg-white">
  <a href="/" class="pl-2.5 font-display text-xl tracking-normal md:pl-5" onclick={() => (open = false)}>Remmerstein</a>

  <nav aria-label="Hoofdmenu" class="ml-9.75 hidden gap-5 md:flex">
    {#each NAV_LINKS as link (link.href)}
      <a
        href={link.href}
        aria-current={page.url.pathname === link.href ? "page" : undefined}
        class="font-ui text-[0.9375rem] leading-[1.875rem] font-medium tracking-[-0.2px] text-[#666] transition-colors hover:text-forest aria-[current=page]:text-forest"
      >
        {link.label}
      </a>
    {/each}
  </nav>

  <Sheet.Root bind:open>
    <Sheet.Trigger aria-label={open ? "Menu sluiten" : "Menu openen"} class="relative mr-2.5 ml-auto size-11 md:hidden">
      <span
        class={cn(
          "absolute top-4 left-3 h-0.5 w-5 rounded-full bg-[#999] transition-transform duration-300",
          open && "translate-y-1.25 rotate-45",
        )}
      ></span>
      <span
        class={cn(
          "absolute top-6.75 left-3 h-0.5 w-5 rounded-full bg-[#999] transition-transform duration-300",
          open && "-translate-y-1.5 -rotate-45",
        )}
      ></span>
    </Sheet.Trigger>

    <Sheet.Content side="top" showCloseButton={false} class="gap-0 border-none px-5 py-5 shadow-none data-[side=top]:top-16">
      <Sheet.Title class="sr-only">Menu</Sheet.Title>
      <nav aria-label="Mobiel menu" class="flex flex-col">
        {#each NAV_LINKS as link (link.href)}
          <a
            href={link.href}
            aria-current={page.url.pathname === link.href ? "page" : undefined}
            class="font-menu text-[2rem]/12 font-semibold tracking-normal aria-[current=page]:text-forest"
            onclick={() => (open = false)}
          >
            {link.label}
          </a>
        {/each}
      </nav>
    </Sheet.Content>
  </Sheet.Root>
</header>
