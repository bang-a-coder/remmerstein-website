<script lang="ts">
  import Hero from "#lib/components/Hero.svelte";
  import HeroVideo from "#lib/components/HeroVideo.svelte";
  import Seo from "#lib/components/Seo.svelte";
  import { Button } from "#lib/components/ui/button/index.ts";
  import firstFrame from "#lib/assets/home/hero-first-frame.tiny.webp?inline";
  import meetings from "#lib/assets/home/meetings.jpg?enhanced&w=2000;1200;800;400";
  import netherlands from "#lib/assets/home/netherlands-map.svg";
  import photography from "#lib/assets/home/photography.jpg?enhanced&w=2000;1200;800;400";
  import weddings from "#lib/assets/home/weddings.jpg?enhanced&w=2000;1200;800;400";

  const events = [
    {
      label: "Huwelijken",
      title: "Voor de speciaalste dag",
      image: weddings,
      alt: "Bruidspaar met gasten voor het landhuis, versierd met rode ballonnen",
    },
    {
      label: "Evenementen",
      title: "Een onvergetelijke indruk",
      image: meetings,
      alt: "Gasten aan gedekte tafels in een lichte kamer van het landhuis",
    },
    {
      label: "Fotografie & Film",
      title: "Uw verhaal",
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

<Hero class="px-5 pb-19 md:pb-17">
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

  <div class="hero-title flex flex-col justify-between gap-24 md:flex-row md:gap-4">
    <h1 class="text-display">Landgoed Remmerstein</h1>
    <p class="text-center font-display text-display tracking-normal whitespace-nowrap">Anno 1912</p>
  </div>
</Hero>

<section class="relative overflow-hidden bg-cream">
  <img
    src={netherlands}
    alt="Kaart van Nederland met een stip op de ligging van Remmerstein"
    width="861"
    height="1016"
    class="pointer-events-none absolute top-[-21.5vw] left-[3vw] w-[127vw] max-w-none md:top-2.5 md:left-2.5 md:w-[52vw]"
  />
  <div class="relative px-5 pt-[111vw] pb-5 md:ml-[50vw] md:pt-[19.3vw] md:pr-5 md:pl-0">
    <blockquote>
      <p class="font-display text-heading tracking-normal">
        “Een huis waar het bos als een warme sjaal in de nek ligt”
      </p>
      <footer class="mt-2.5 font-display text-2xl/[1.2] tracking-normal">-Louisa Amelia van Hoytema</footer>
    </blockquote>
    <p class="mt-30 text-2xl/9">
      Remmerstein is een landgoed dat al generaties in beheer is door dezelfde familie. Het is prachtig gelegen in het
      nationaal park Utrechtse Heuvelrug nabij de Nederrijn. Remmerstein heeft iets voor iedereen. Van genieten van een
      wandeling door de bossen, tot een onvergetelijke dag in de tuin en het huis.
    </p>
  </div>
</section>

<div class="relative h-160">
  <enhanced:img
    src="#lib/assets/home/house-front.jpg"
    alt="Het landhuis met rieten dak achter siergrassen en borders"
    sizes="100vw"
    class="size-full object-cover object-top"
  />
  <div class="absolute inset-0 bg-[linear-gradient(#fffff4_0%,rgba(186,193,183,0)_47%,#1b4d3f_100%)]"></div>
</div>

<section class="bg-forest px-gutter pt-21 pb-12.5 md:pt-12.5">
  <h2 class="text-heading text-white">Actueel nieuws</h2>
  <article class="mt-11.5 rounded-[9px] bg-white p-4 text-ink">
    <h3 class="font-body text-base/6 tracking-[-0.02em]">Open Tuindag</h3>
    <div class="mt-2.5 text-xl/7.5">
      <p>
        De 18e eeuwse buitenplaats Remmerstein opent, na het succes van vorig jaar, haar historische tuin op zaterdag 13
        juni van 10.00 uur tot 15.30 uur. Kom je verwonderen over de rozen, de bloemen, de heesters, de bomen en het
        uitzicht. Gidsen van het IVN Natuurwerkt! vertellen u graag meer over de tuin. De toegang bedraagt €7,50 inclusief
        een drankje en wat lekkers; voor kinderen is het gratis.
      </p>
      <p class="mt-7.5">Voor meer informatie kunt u terecht op onze nieuws pagina.</p>
    </div>
    <div class="mt-1.5 flex justify-end">
      <Button href="/nieuws" variant="outline" size="pill" class="border-[#222]">Nieuws</Button>
    </div>
  </article>

  <div class="mt-11.5 flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
    <h2 class="text-heading text-white">Evenementen</h2>
    <Button
      href="/evenementen"
      variant="outline"
      class="h-10 w-60 self-center rounded-full border-white font-ui text-sm font-semibold tracking-normal text-white hover:bg-white/10 md:self-auto"
    >
      Lees meer
    </Button>
  </div>
  <div class="mt-3.5 grid gap-2.5 md:grid-cols-3">
    {#each events as event (event.label)}
      <article class="rounded-[9px] bg-white p-4 text-ink">
        <p class="text-base/6">{event.label}</p>
        <h3 class="mt-1 font-body text-xl/7.5 tracking-[-0.02em]">{event.title}</h3>
        <enhanced:img
          src={event.image}
          alt={event.alt}
          sizes="(min-width: 48rem) 30vw, 90vw"
          class="mt-3.5 h-70 w-full rounded-[5px] object-cover"
        />
      </article>
    {/each}
  </div>

  <h2 class="mt-11.5 text-heading text-white">& meer</h2>
  <div class="mt-3 grid gap-2.5 md:grid-cols-2">
    <article class="grid gap-1 rounded-[9px] bg-white p-4 text-ink lg:grid-cols-2">
      <div>
        <p class="text-base/6">Hout te koop</p>
        <h3 class="mt-1 font-body text-xl/7.5 tracking-[-0.02em]">Uit de bossen van Landgoed Remmerstein</h3>
        <p class="mt-7 font-ui text-base/6">
          Minimaal <strong>1m<sup>3</sup></strong><br />
          Contact voor hout +31 6 51260631
        </p>
      </div>
      <enhanced:img
        src="#lib/assets/home/firewood.jpg"
        alt="Hoge stapel gekloofd brandhout"
        sizes="(min-width: 64rem) 22vw, 90vw"
        class="h-52 w-full rounded-[5px] object-cover"
      />
    </article>
    <article class="flex flex-col rounded-[9px] bg-white p-4 text-ink">
      <p class="text-base/6">Aanvraag op maat</p>
      <h3 class="mt-2.5 font-body text-xl/7.5 tracking-[-0.02em]">Laat ons weten wat u zich voorstelt</h3>
      <div class="mt-auto flex justify-end pt-1.5">
        <Button href="/contact" variant="outline" size="pill" class="border-[#222]">Contact</Button>
      </div>
    </article>
  </div>
</section>

<section class="@container bg-cream px-3.75 pt-12.5 pb-12.5 md:px-gutter">
  <h2 class="text-center text-[5.25cqi]/[1.2] whitespace-nowrap">Honderdtwintig jaar Geschiedenis</h2>

  <dl class="mt-27.5 flex flex-col items-center gap-8.75 text-center text-ink md:flex-row md:items-start md:justify-around">
    {#each stats as stat (stat.label)}
      <div>
        <dt class="text-xl/6 tracking-normal">{stat.label}</dt>
        <dd class="mt-2.5 font-display text-5xl/[1.2] tracking-normal">{stat.value}</dd>
      </div>
    {/each}
  </dl>

  <p class="mt-27.5 text-center text-2xl/9">
    Zoals gezien op: <strong>NPO BinnensteBuiten & Het Geheugenspel</strong>
  </p>
</section>

<section class="grid items-start gap-11 bg-cream px-3.75 pt-3.75 pb-3.75 md:grid-cols-2 md:px-gutter md:pt-12.5 md:pb-12.5">
  <div>
    <h2 class="text-display">Locatie</h2>
    <div class="mt-8.25 text-xl/6 tracking-normal text-ink">
      <p><strong>Parkeren:</strong><br />Voor evenementen zijn er parkeergelegenheden op het landgoed aanwezig.</p>
      <p class="mt-6"><strong>Landgoedbos:</strong><br />Het bos van Landgoed Remmerstein is toegankelijk voor publiek.</p>
    </div>
  </div>

  <div class="relative h-97.5 overflow-hidden rounded-[10px] shadow-[0_1px_10px_rgb(0_0_0/0.1)]">
    <enhanced:img
      src="#lib/assets/home/location-map.png"
      alt="Kaart van de omgeving van Rhenen met de ligging van het landgoed"
      sizes="(min-width: 48rem) 45vw, 90vw"
      class="size-full object-cover object-right"
    />
    <div class="absolute inset-x-0 bottom-0 flex h-24.5 items-center justify-between gap-4 bg-white px-5">
      <p class="text-[0.8rem]/[1.5] lg:text-xl/7.5">Oude Veensegrindweg 15,<br />3911 TA Rhenen, Netherlands</p>
      <Button href="/contact" size="pill" class="hover:bg-forest/90">Contact</Button>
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
</style>
