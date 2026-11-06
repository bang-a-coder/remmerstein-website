<script lang="ts">
  import Gallery, { type Photo } from "#lib/components/Gallery.svelte";
  import Hero from "#lib/components/Hero.svelte";
  import Seo from "#lib/components/Seo.svelte";
  import Timeline from "#lib/components/Timeline.svelte";
  import VimeoFilm from "#lib/components/VimeoFilm.svelte";

  import heroPreview from "#lib/assets/history/hero.tiny.webp?inline";
  import achterhof from "#lib/assets/events/achterhof.jpg?enhanced&w=2000;1200;800;400";
  import visitors from "#lib/assets/events/hero.jpg?enhanced&w=2000;1200;800;400";
  import pergola from "#lib/assets/events/pergola.jpg?enhanced&w=2000;1200;800;400";
  import archive1 from "#lib/assets/history/archive-1.jpg?enhanced&w=2000;1200;800;400";
  import archive2 from "#lib/assets/history/archive-2.jpg?enhanced&w=2000;1200;800;400";
  import currentGeneration from "#lib/assets/history/current-generation.jpg?enhanced&w=2000;1200;800;400";
  import gardenWall from "#lib/assets/history/garden-wall.jpg?enhanced&w=2000;1200;800;400";
  import louise from "#lib/assets/history/louise.jpg?enhanced&w=2000;1200;800;400";
  import previousGeneration from "#lib/assets/history/previous-generation.jpg?enhanced&w=2000;1200;800;400";
  import bosgroep from "#lib/assets/partners/bosgroep.png?enhanced&w=2000;1200;800;400";
  import ivn from "#lib/assets/partners/ivn.jpg?enhanced&w=2000;1200;800;400";
  import rhenen from "#lib/assets/partners/rhenen.png?enhanced&w=2000;1200;800;400";
  import utrecht from "#lib/assets/partners/utrecht.png?enhanced&w=2000;1200;800;400";

  const portraits = [
    {
      image: louise,
      alt: "Geschilderd portret van Louise Amelia van Hoytema in een witte jurk",
      caption: "Louise Amelia van Hoytema 1885 - 1977",
    },
    { image: previousGeneration, alt: "Twee vrouwen van de vorige generatie in het huis", caption: "De vorige generatie" },
    { image: currentGeneration, alt: "Vrouw van de huidige generatie op een tuinmuur tussen de rozen", caption: "De generatie van nu" },
  ];

  const gallery: Photo[] = [
    { image: archive1, alt: "Oude foto van de tuin met het gazon en de paden", class: "h-48 rounded-[10px] md:h-85.5" },
    { image: archive2, alt: "Oude foto van het huis achter de pergola", class: "h-48 rounded-[10px] md:col-span-2 md:h-85.5" },
    { image: achterhof, alt: "Gasten op het gazon van het achterhof", class: "col-span-2 h-67 rounded-[10px] object-[51.5%_68.2%] md:col-span-3" },
    { image: pergola, alt: "Bezoekers in de tuin bij de pergola", class: "col-span-2 h-50 rounded-[10px] md:col-span-1 md:h-66" },
    { image: gardenWall, alt: "Oude gemetselde muur met waterbassin en siergrassen", class: "col-span-2 h-50 rounded-[10px] md:col-span-1 md:h-66" },
    { image: visitors, alt: "Bezoekers wandelen door de tuin naast het huis", class: "col-span-2 h-50 rounded-[10px] md:col-span-1 md:h-66" },
  ];

  const partners = [
    { image: bosgroep, alt: "Bosgroep Noord-Oost Nederland" },
    { image: ivn, alt: "IVN Natuureducatie Veenendaal-Rhenen" },
    { image: rhenen, alt: "Gemeente Rhenen" },
    { image: utrecht, alt: "Provincie Utrecht" },
  ];
</script>

<Seo
  title="Geschiedenis & familie"
  description="De geschiedenis van Landgoed Remmerstein, van de eerste vermelding in 1462 tot de familie die het landgoed vandaag beheert."
/>

<Hero class="px-5 pb-17">
  {#snippet media()}
    <img src={heroPreview} alt="" class="absolute inset-0 size-full scale-110 object-cover blur-xl object-top" />
    <enhanced:img
      src="#lib/assets/history/hero.png"
      alt="Brandende lantaarn aan de gevel van het huis in de avondschemering"
      sizes="100vw"
      fetchpriority="high"
      loading="eager"
      class="absolute inset-0 size-full object-cover object-top"
    />
  {/snippet}
  <h1 class="text-hero">Geschiedenis & Familie</h1>
</Hero>

<section class="bg-forest px-7.5 py-24 md:px-5">
  <h2 class="sr-only">Tijdlijn</h2>
  <Timeline />
</section>

<section class="bg-cream px-6.25 py-15">
  <div class="column">
    <h2 class="text-heading">Familie Geschiedenis</h2>
    <div class="mt-9.25 space-y-5 text-base/6">
      <p>
        Martinus Cornelis Philipse werd geboren in 1883. Philipse schreef zich in voor een opleiding tot houtvester. Dit
        was een wetenschappelijke opleiding voor bosbeheer. In 1908, op 25-jarige leeftijd, kwam hij naar Rhenen omdat hij
        in 1907 het landgoed Remmerstein had gekocht en later in 1913 delen in de Blauwe Kamer zou erven.
      </p>
      <p>
        Philipse trouwde op 16 februari 1912 met Louisa Amelia van Hoytema. Louisa mocht de plek voor het nieuwe landhuis
        uitzoeken. Zij had een goede sense of place. Het bos ‘als een warme shawl om de hals’, uitkijkend over de velden
        naar de Grebbeberg. Nog steeds is het een unieke ligging, on-Nederlands.
      </p>
    </div>
  </div>

  <ul class="mx-auto mt-9.25 flex max-w-225 flex-col items-center gap-4 md:flex-row md:items-start md:justify-between">
    {#each portraits as portrait (portrait.caption)}
      <li class="w-50 text-center text-base/6">
        <enhanced:img src={portrait.image} alt={portrait.alt} sizes="200px" class="size-50 rounded-full object-cover" />
        <p class="mt-4 min-h-12 whitespace-pre-line">{portrait.caption}</p>
      </li>
    {/each}
  </ul>

  <div class="column mt-9.25 space-y-5 text-base/6">
    <p>
      Zij kregen twee kinderen: Willem Jacob Dominicus (1913–2005) en Anna Cornelia (1915–2010). Willem werd diplomaat en
      bleef ongehuwd. Anna huwde in 1937 met mr. Samuel Pieter baron Bentinck. Uit dit huwelijk werden twee dochters
      geboren, die beiden getrouwd zijn.
    </p>
    <p>
      Inmiddels staan de achterkleinkinderen van Martinus en Louisa Philipse aan het roer van het familie Landgoed. Zij
      zetten hun vrije tijd in om het Landgoed Remmerstein met liefde voor de natuur en het erfgoed te beheren en te
      behouden om het straks weer aan de nieuwe generatie te kunnen overdragen.
    </p>
  </div>
</section>

<section class="bg-forest px-5 pt-16.75 pb-23.5 text-center text-white">
  <h2 class="text-heading">Toekomst Visie</h2>
  <p class="column mt-5 text-2xl/9">
    Als beheerders van het landgoed hebben wij één duidelijk doel. Het landgoed in goede staat na laten aan de volgende
    generaties.
  </p>
</section>

<section class="bg-cream px-6.25 pt-12.5">
  <VimeoFilm />
  <Gallery photos={gallery} class="mt-9.25 max-w-250" />
</section>

<section class="bg-cream px-6.25 pt-15">
  <h2 class="column text-heading">Onze Partners</h2>
  <ul class="mx-auto mt-9.25 grid w-fit gap-4 md:grid-cols-2">
    {#each partners as partner (partner.alt)}
      <li>
        <enhanced:img src={partner.image} alt={partner.alt} sizes="280px" class="h-25 w-70 object-contain" />
      </li>
    {/each}
  </ul>
</section>
