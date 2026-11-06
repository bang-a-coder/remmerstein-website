<script lang="ts">
  import Facts from "#lib/components/Facts.svelte";
  import Gallery, { type Photo } from "#lib/components/Gallery.svelte";
  import Hero from "#lib/components/Hero.svelte";
  import Places, { type Place } from "#lib/components/Places.svelte";
  import Seo from "#lib/components/Seo.svelte";
  import { offers, type Offer } from "#lib/content/events.ts";

  import heroPreview from "#lib/assets/events/hero.tiny.webp?inline";
  import achterhof from "#lib/assets/events/achterhof.jpg?enhanced&w=2000;1200;800;400";
  import bellagio from "#lib/assets/events/bellagio.jpg?enhanced&w=2000;1200;800;400";
  import centraleHal from "#lib/assets/events/centrale-hal.jpg?enhanced&w=2000;1200;800;400";
  import diningRoom from "#lib/assets/events/dining-room.jpg?enhanced&w=2000;1200;800;400";
  import drawingRoom from "#lib/assets/events/drawing-room.jpg?enhanced&w=2000;1200;800;400";
  import visitors from "#lib/assets/events/hero.jpg?enhanced&w=2000;1200;800;400";
  import morningRoom from "#lib/assets/events/morning-room.jpg?enhanced&w=2000;1200;800;400";
  import pergola from "#lib/assets/events/pergola.jpg?enhanced&w=2000;1200;800;400";
  import tuinkamer from "#lib/assets/events/tuinkamer.jpg?enhanced&w=2000;1200;800;400";
  import voortuin from "#lib/assets/events/voortuin.jpg?enhanced&w=2000;1200;800;400";
  import meetings from "#lib/assets/home/meetings.jpg?enhanced&w=2000;1200;800;400";
  import weddings from "#lib/assets/home/weddings.jpg?enhanced&w=2000;1200;800;400";

  const gallery: Photo[] = [
    { image: meetings, alt: "Gasten aan gedekte tafels tijdens een bijeenkomst", class: "h-48 md:h-85.5" },
    { image: drawingRoom, alt: "Gedekte tafel met bloemen in een kamer met staande klok", class: "h-48 md:col-span-2 md:h-85.5" },
    { image: pergola, alt: "Bezoekers op het gazon voor de pergola", class: "col-span-2 h-50 md:col-span-1 md:h-66" },
    { image: achterhof, alt: "Huwelijksceremonie met gasten op witte stoelen in het achterhof", class: "col-span-2 h-50 md:col-span-1 md:h-66" },
    { image: visitors, alt: "Bezoekers wandelen door de tuin naast het huis", class: "col-span-2 h-50 md:col-span-1 md:h-66" },
    { image: weddings, alt: "Bruidspaar met gasten voor het landhuis", class: "col-span-2 h-67 object-[47.7%_67.8%] md:col-span-3" },
  ];

  const rooms: Place[] = [
    {
      title: "Morning Room",
      text: "De perfecte locatie voor een breakout room, intiem overleg of voor catering om zich op te stellen.",
      image: morningRoom,
      alt: "Morning Room met terracotta wanden, antieke kast en perzisch tapijt",
    },
    {
      title: "Centrale Hal",
      text: "Het centrale punt van het huis waar alle kamers samenkomen. Ideaal voor een warm welkom en uitloop naar het achterhof.",
      image: centraleHal,
      alt: "Lichte centrale hal met ronde tafel en parketvloer",
    },
  ];

  const roomsWide: Place[] = [
    {
      title: "Tuinkamer",
      text: "Het warme hart van het huis. Van diners en huwelijks ceremonies tot vergaderingen. De plek in het huis om samen te komen bij de haard en toegang tot het terras. De kamer heeft 60 sta plekken, 40 plekken voor losse stoelen en 15-20 plekken voor een zittend diner.",
      image: tuinkamer,
      alt: "Tuinkamer met balkenplafond, rode fauteuils en openslaande deuren",
    },
    {
      title: "Dining Room",
      text: "Met uitzicht op the rotonde voor de entree en verbonden aan de keuken en de hal is dit de perfecte locatie voor een diner. Deze kamer heeft zitplekken aan tafels voor 15 man.",
      image: diningRoom,
      alt: "Eetkamer met gedekte tafel voor grote ramen",
    },
  ];

  const gardens: Place[] = [
    {
      title: "Bellagio",
      text: "Als kleine zijtuin van de voortuin kijkt dit stukje grond prachtig uit op een van oude beuken lanen en op de de voortuin. Een intieme en knusse tuin locatie (foto: Van Donkelaar)",
      image: bellagio,
      alt: "Groen gazon omringd door borders en hoge bomen",
    },
    {
      title: "Achterhof",
      text: "Direct verbonden aan de centrale hal is dit de ideale tuin locatie voor een ceremony of een seminar. Dit afgesloten stukje tuin is ideaal voor kleinere standalone occasions of als een kleine escape uit de drukte",
      image: achterhof,
      alt: "Ceremonie met gasten op het gazon van het achterhof",
    },
  ];

  const gardensWide: Place[] = [
    {
      title: "De Voortuin",
      text: "De voortuin is opgesplitst in 3 terrassen. Elk met zijn eigen charmes. Het bovenste en middel terras zijn ideaal voor evenementen, terwijl het onderste terras met name een stukje prachtige tuin is om op uit te kijken.",
      image: voortuin,
      alt: "Voortuin in de herfst met het huis achter kleurige bomen",
    },
  ];
</script>

<Seo
  title="Evenementen, huwelijken & film"
  description="Trouwen, vergaderen, een tuinbezoek of een filmshoot op Landgoed Remmerstein, een monumentaal landhuis met tuin in Rhenen."
/>

{#snippet offer(item: Offer)}
  <article>
    <div class="column">
      <p class="text-base/[1.2] tracking-normal">{item.eyebrow}</p>
      <h2 class="mt-1 text-heading">{item.title}</h2>
    </div>
    <div class="mt-9.25">
      <Facts facts={item.facts} />
    </div>
    <div class="column mt-9.25 space-y-5 text-base/6">
      {#each item.body as paragraph (paragraph)}
        <p>{paragraph}</p>
      {/each}
    </div>
  </article>
{/snippet}

<Hero>
  {#snippet media()}
    <img src={heroPreview} alt="" class="absolute inset-0 size-full scale-110 object-cover blur-xl object-left md:object-center" />
    <enhanced:img
      src="#lib/assets/events/hero.jpg"
      alt="Bezoekers wandelen door de tuin naast het huis"
      sizes="100vw"
      fetchpriority="high"
      loading="eager"
      class="absolute inset-0 size-full object-cover object-left md:object-center"
    />
  {/snippet}
  <h1 class="text-hero max-md:text-[11.6vw]/[1.3]">Evenementen, Huwelijken & Film</h1>
</Hero>

<div class="bg-cream px-6.25 pt-6.25 pb-6.25 md:pt-15 md:pb-15">
  <div class="space-y-12.5 md:space-y-27.5">
    {#each offers.slice(0, 2) as item (item.title)}
      {@render offer(item)}
    {/each}
  </div>
  <Gallery photos={gallery} class="mt-9.25" />
  <div class="mt-12.5 space-y-12.5 md:mt-21 md:space-y-30">
    {#each offers.slice(2) as item (item.title)}
      {@render offer(item)}
    {/each}
  </div>
</div>

<section class="bg-forest px-5 py-10 text-white md:py-20">
  <Places squares={rooms} wide={roomsWide} />
</section>

<section class="bg-cream px-5 py-10 text-forest md:py-20">
  <Places squares={gardens} wide={gardensWide} />
</section>
