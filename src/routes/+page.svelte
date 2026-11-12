<script lang="ts">
  import ArrowRightIcon from "@lucide/svelte/icons/arrow-right";
  import Hero from "#lib/components/Hero.svelte";
  import HeroVideo from "#lib/components/HeroVideo.svelte";
  import MoreLink from "#lib/components/MoreLink.svelte";
  import Seo from "#lib/components/Seo.svelte";
  import { Button } from "#lib/components/ui/button/index.ts";
  import firstFrame from "#lib/assets/home/hero-first-frame.tiny.webp?inline";
  import meetings from "#lib/assets/home/meetings.jpg?enhanced&w=2000;1600;1200;900;600;400";
  import netherlands from "#lib/assets/home/netherlands-map.svg";
  import photography from "#lib/assets/home/photography.jpg?enhanced&w=2000;1600;1200;900;600;400";
  import weddings from "#lib/assets/home/weddings.jpg?enhanced&w=2000;1600;1200;900;600;400";

  const events = [
    {
      label: "Huwelijken",
      title: "Voor de speciaalste dag",
      href: "/evenementen#huwelijken",
      image: weddings,
      alt: "Bruidspaar met gasten voor het landhuis, versierd met rode ballonnen",
    },
    {
      label: "Evenementen",
      title: "Een onvergetelijke indruk",
      href: "/evenementen#meetings",
      image: meetings,
      alt: "Gasten aan gedekte tafels in een lichte kamer van het landhuis",
    },
    {
      label: "Fotografie & Film",
      title: "Uw verhaal",
      href: "/evenementen#film",
      image: photography,
      alt: "Het landhuis achter herfstkleurige bomen en een groot gazon",
    },
  ];

  const stats = [
    { label: "Gebouwd", value: "1912" },
    { label: "Open voor evenementen sinds", value: "2015" },
    { label: "Eventementen", value: "250+" },
  ];
</script>

<Seo description="Een huis waar het bos als een warme sjaal in de nek ligt." />

<Hero>
  {#snippet media()}
    <img src={firstFrame} alt="" class="absolute inset-0 size-full scale-110 object-cover blur-xl" />
    <enhanced:img
      src="#lib/assets/home/hero-first-frame.jpg"
      alt="Luchtfoto van het landhuis en de tuinen van Remmerstein"
      sizes="100vw"
      fetchpriority="high"
      loading="eager"
      class="absolute inset-0 size-full object-cover"
    />
    <HeroVideo />
  {/snippet}

  <div class="hero-title flex flex-col justify-between gap-f13 md:flex-row md:items-baseline md:gap-f21">
    <h1 class="text-hero">Landgoed Remmerstein</h1>
    <p class="font-display text-heading tracking-[0.02em] whitespace-nowrap max-md:text-brass-light">Anno 1912</p>
  </div>
  <span class="cue" aria-hidden="true"></span>
</Hero>

<section class="bg-cream px-gutter py-section">
  <div class="reveal mx-auto grid max-w-gallery items-center gap-f55 md:grid-golden-reverse md:gap-f89">
    <img
      src={netherlands}
      alt="Kaart van Nederland met een stip op de ligging van Remmerstein"
      width="861"
      height="1016"
      class="mx-auto w-full max-w-110"
    />
    <div>
      <blockquote>
        <p class="-indent-[0.42em] font-display text-heading [hanging-punctuation:first]">
          “Een huis waar het bos als een warme sjaal in de nek ligt”
        </p>
        <footer class="mt-f21 label text-brass">– Louisa Amelia van Hoytema</footer>
      </blockquote>
      <p class="mt-f34 max-w-column text-lead text-ink-soft">
        Remmerstein is een landgoed dat al generaties in beheer is door dezelfde familie. Het is prachtig gelegen in het
        nationaal park Utrechtse Heuvelrug nabij de Nederrijn. Remmerstein heeft iets voor iedereen. Van genieten van een
        wandeling door de bossen, tot een onvergetelijke dag in de tuin en het huis.
      </p>
    </div>
  </div>
</section>

<div class="relative h-[clamp(21rem,38.2vw,34rem)]">
  <enhanced:img
    loading="lazy"
    src="#lib/assets/home/house-front.jpg"
    alt="Het landhuis met rieten dak achter siergrassen en borders"
    sizes="100vw"
    class="size-full object-cover object-top"
  />
  <div class="absolute inset-0 bg-[linear-gradient(#fffff4_0%,rgba(255,255,244,0)_38.2%,rgba(27,77,63,0)_61.8%,#1b4d3f_100%)]"></div>
</div>

<section class="bg-forest px-gutter pt-f55 pb-section text-cream">
  <div class="mx-auto max-w-page">
    <div class="grid gap-f34 md:grid-golden-reverse md:gap-f55">
      <h2 class="text-heading">Actueel nieuws</h2>
      <article class="reveal rounded-card bg-cream p-f21 text-ink shadow-card md:p-f34">
        <h3 class="font-display text-title">Open Tuindag</h3>
        <div class="mt-f13 max-w-column space-y-f13">
          <p>
            De 18e eeuwse buitenplaats Remmerstein opent, na het succes van vorig jaar, haar historische tuin op zaterdag 13
            juni van 10.00 uur tot 15.30 uur. Kom je verwonderen over de rozen, de bloemen, de heesters, de bomen en het
            uitzicht. Gidsen van het IVN Natuurwerkt! vertellen u graag meer over de tuin. De toegang bedraagt €7,50 inclusief
            een drankje en wat lekkers; voor kinderen is het gratis.
          </p>
          <p>Voor meer informatie kunt u terecht op onze nieuws pagina.</p>
        </div>
        <MoreLink href="/nieuws" class="mt-f21 text-forest">Nieuws</MoreLink>
      </article>
    </div>

    <div class="mt-f89 flex items-end justify-between gap-f21">
      <h2 class="text-heading">Evenementen</h2>
      <MoreLink href="/evenementen" class="mb-2 text-brass-light max-md:hidden">Lees meer</MoreLink>
    </div>
    <div class="mt-f34 grid gap-f13 md:grid-cols-3 md:gap-f21">
      {#each events as event (event.label)}
        <a
          href={event.href}
          class="reveal group flex flex-col overflow-hidden rounded-card bg-cream text-ink shadow-card transition-transform duration-377 ease-gold hover:-translate-y-1"
        >
          <span class="block aspect-[1.618] overflow-hidden">
            <enhanced:img
              loading="lazy"
              src={event.image}
              alt={event.alt}
              sizes="(min-width: 48rem) 30vw, 90vw"
              class="size-full object-cover transition-transform duration-610 ease-gold group-hover:scale-105"
            />
          </span>
          <span class="flex items-end justify-between gap-f13 p-f21">
            <span>
              <span class="block label text-brass">{event.label}</span>
              <span class="mt-f5 block font-display text-title">{event.title}</span>
            </span>
            <ArrowRightIcon size={21} class="mb-1 shrink-0 text-forest transition-transform duration-377 ease-gold group-hover:translate-x-1" />
          </span>
        </a>
      {/each}
    </div>
    <MoreLink href="/evenementen" class="mt-f21 text-brass-light md:hidden">Lees meer</MoreLink>

    <h2 class="mt-f89 text-heading">& meer</h2>
    <div class="mt-f34 grid gap-f13 md:gap-f21 lg:grid-golden">
      <article class="reveal grid overflow-hidden rounded-card bg-cream text-ink shadow-card md:grid-cols-2">
        <div class="p-f21 md:p-f34">
          <p class="label text-brass">Hout te koop</p>
          <h3 class="mt-f5 font-display text-title">Uit de bossen van Landgoed Remmerstein</h3>
          <p class="mt-f21 text-ink-soft">
            Minimaal <strong>1m<sup>3</sup></strong><br />
            Contact voor hout <a href="tel:+31651260631" class="underline decoration-brass underline-offset-4 whitespace-nowrap">+31 6 51260631</a>
          </p>
        </div>
        <enhanced:img
          loading="lazy"
          src="#lib/assets/home/firewood.jpg"
          alt="Hoge stapel gekloofd brandhout"
          sizes="(min-width: 64rem) 30vw, 90vw"
          class="aspect-[1.618] size-full object-cover md:aspect-auto"
        />
      </article>
      <a
        href="/contact"
        class="reveal group flex flex-col justify-between gap-f34 rounded-card bg-cream p-f21 text-ink shadow-card transition-transform duration-377 ease-gold hover:-translate-y-1 md:p-f34"
      >
        <span>
          <span class="block label text-brass">Aanvraag op maat</span>
          <span class="mt-f5 block font-display text-title">Laat ons weten wat u zich voorstelt</span>
        </span>
        <span class="flex items-center gap-f8 label text-forest">
          Contact
          <ArrowRightIcon size={16} class="transition-transform duration-377 ease-gold group-hover:translate-x-1" />
        </span>
      </a>
    </div>
  </div>
</section>

<section class="bg-cream px-gutter pt-section">
  <div class="@container mx-auto max-w-page">
    <h2 class="text-center text-heading md:text-[5.2cqi]/[1.2] md:whitespace-nowrap">Honderdtwintig jaar Geschiedenis</h2>

    <dl class="reveal mx-auto mt-f55 grid max-w-gallery divide-forest/13 text-center max-md:divide-y md:grid-cols-3 md:divide-x">
      {#each stats as stat (stat.label)}
        <div class="flex flex-col-reverse gap-f8 py-f21 md:px-f34 md:py-0">
          <dt class="label text-brass">{stat.label}</dt>
          <dd class="font-display text-display">{stat.value}</dd>
        </div>
      {/each}
    </dl>

    <p class="mt-f55 text-center text-ink-soft">
      Zoals gezien op: <strong class="text-ink">NPO BinnensteBuiten & Het Geheugenspel</strong>
    </p>
  </div>
</section>

<section class="bg-cream px-gutter py-section">
  <div class="mx-auto grid max-w-page items-center gap-f34 md:gap-f89 lg:grid-golden-reverse">
    <div>
      <h2 class="text-display">Locatie</h2>
      <div class="mt-f21 space-y-f13 text-ink-soft">
        <p><strong class="text-ink">Parkeren:</strong><br />Voor evenementen zijn er parkeergelegenheden op het landgoed aanwezig.</p>
        <p><strong class="text-ink">Landgoedbos:</strong><br />Het bos van Landgoed Remmerstein is toegankelijk voor publiek.</p>
      </div>
    </div>

    <div class="reveal relative overflow-hidden rounded-card shadow-card">
      <enhanced:img
        loading="lazy"
        src="#lib/assets/home/location-map.png"
        alt="Kaart van de omgeving van Rhenen met de ligging van het landgoed"
        sizes="(min-width: 64rem) 60vw, 90vw"
        class="aspect-[1.618] w-full object-cover object-right"
      />
      <div class="flex items-center justify-between gap-f13 bg-cream p-f21">
        <p class="text-fine md:text-body">Oude Veensegrindweg 15,<br />3911 TA Rhenen, Netherlands</p>
        <Button href="/contact" size="pill">Contact</Button>
      </div>
    </div>
  </div>
</section>

<style>
  /* The hero title drifts up slightly faster than the page scrolls. */
  @supports (animation-timeline: scroll()) {
    @media (prefers-reduced-motion: no-preference) {
      .hero-title {
        animation: drift linear both;
        animation-timeline: scroll(root);
        animation-range: 0 100svh;
      }
    }
  }

  @keyframes drift {
    to {
      transform: translateY(-10svh);
    }
  }

  /* A thin line that invites the scroll, sitting in the space under the title. */
  .cue {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 1px;
    height: var(--spacing-f34);
    overflow: hidden;
    background: rgb(255 255 244 / 0.21);
  }

  .cue::after {
    content: "";
    position: absolute;
    inset: 0;
    background: var(--color-cream);
  }

  @media (prefers-reduced-motion: no-preference) {
    .cue::after {
      animation: cue 2584ms var(--ease-gold) infinite;
    }
  }

  @keyframes cue {
    from {
      transform: translateY(-100%);
    }
    61.8%,
    to {
      transform: translateY(100%);
    }
  }
</style>
