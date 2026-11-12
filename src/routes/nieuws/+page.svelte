<script lang="ts">
  import MoreLink from "#lib/components/MoreLink.svelte";
  import Seo from "#lib/components/Seo.svelte";
  import { news } from "#lib/content/news.ts";

  const dateFormat = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short", year: "numeric" });
</script>

<Seo title="Nieuws" description="Het laatste nieuws van Landgoed Remmerstein, van open tuindagen tot onderscheidingen." />

<section class="bg-forest px-gutter pt-[calc(4rem+var(--spacing-section))] pb-section">
  <h1 class="text-center text-display text-cream">Nieuws</h1>

  <div class="mx-auto mt-f55 flex max-w-column flex-col gap-f21">
    {#each news as item, index (item.date)}
      <article class="reveal rounded-card bg-cream p-f21 text-ink shadow-card md:p-f34">
        <time datetime={item.date} class="block label text-brass">
          {dateFormat.format(new Date(item.date))}
        </time>
        <h2 class="mt-f5 text-title">{item.title}</h2>
        {#if item.quote || item.body || item.link}
          <div class="mt-f13 space-y-f13">
            {#if item.quote}
              <p class="text-ink-soft"><em>{item.quote}</em></p>
            {/if}
            {#if item.body}
              <p>{item.body}</p>
            {/if}
            {#if item.link}
              <MoreLink href={item.link.href} class="text-forest">{item.link.label}</MoreLink>
            {/if}
          </div>
        {/if}
        <enhanced:img loading={index === 0 ? "eager" : "lazy"} fetchpriority={index === 0 ? "high" : "auto"} src={item.image} alt={item.alt} sizes="(min-width: 40rem) 600px, calc(100vw - 5.5rem)" class="mt-f21 w-full rounded-image" />
      </article>
    {/each}
  </div>
</section>
