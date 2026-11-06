<script lang="ts">
  import Seo from "#lib/components/Seo.svelte";
  import { news } from "#lib/content/news.ts";

  const dateFormat = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", year: "numeric" });
</script>

<Seo title="Nieuws" description="Het laatste nieuws van Landgoed Remmerstein, van open tuindagen tot onderscheidingen." />

<section class="bg-forest px-2.5 pt-44 pb-30 md:pt-43">
  <h1 class="text-center text-display text-white">Nieuws</h1>

  <div class="mx-auto mt-18 flex max-w-150 flex-col gap-5 md:mt-16.5">
    {#each news as item (item.date)}
      <article class="rounded-[5px] bg-white p-4">
        <time datetime={item.date} class="block font-ui text-[0.88rem]/normal font-medium text-[#636363]">
          {dateFormat.format(new Date(item.date))}
        </time>
        <h2 class="mt-2.5 border-b border-black/10 pb-2.5 font-body text-[1.2rem]/normal tracking-[-0.02em] md:w-[55%]">
          {item.title}
        </h2>
        <div class="mt-2.5 space-y-5 text-base/6">
          {#if item.quote}
            <p><em>{item.quote}</em></p>
          {/if}
          {#if item.body}
            <p>{item.body}</p>
          {/if}
          {#if item.link}
            <p>
              <a href={item.link.href} class="text-[#09f] underline underline-offset-2">{item.link.label}</a>
            </p>
          {/if}
        </div>
        <enhanced:img src={item.image} alt={item.alt} sizes="(min-width: 40rem) 600px, 100vw" class="mt-0 w-full" />
      </article>
    {/each}
  </div>
</section>
