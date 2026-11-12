<script lang="ts">
  import Facts from "#lib/components/Facts.svelte";
  import Gallery, { type Photo } from "#lib/components/Gallery.svelte";
  import Hero from "#lib/components/Hero.svelte";
  import MoreLink from "#lib/components/MoreLink.svelte";
  import Seo from "#lib/components/Seo.svelte";

  import heroPreview from "#lib/assets/home/house-front.tiny.webp?inline";
  import rijksdienst from "#lib/assets/estate/rijksdienst.svg";
  import garden1 from "#lib/assets/estate/garden-1.jpg?enhanced&w=2000;1600;1200;900;600;400";
  import garden2 from "#lib/assets/estate/garden-2.jpg?enhanced&w=2000;1600;1200;900;600;400";
  import garden3 from "#lib/assets/estate/garden-3.jpg?enhanced&w=2000;1600;1200;900;600;400";
  import garden4 from "#lib/assets/estate/garden-4.jpg?enhanced&w=2000;1600;1200;900;600;400";
  import garden5 from "#lib/assets/estate/garden-5.jpg?enhanced&w=2000;1600;1200;900;600;400";
  import garden6 from "#lib/assets/estate/garden-6.jpg?enhanced&w=2000;1600;1200;900;600;400";

  const REGISTER = "https://monumentenregister.cultureelerfgoed.nl/monumentenregister?tekst=remmerstein";

  const gallery: Photo[] = [
    { image: garden1, alt: "Bloeiende border langs een tuinpad", span: 8 },
    { image: garden2, alt: "Gazon en strakke hagen met hoge bomen op de achtergrond", span: 5 },
    { image: garden3, alt: "Het landhuis gezien vanaf de oprit met geparkeerde auto's", span: 13 },
    { image: garden4, alt: "Bezoekers bij een border onder een blauwe lucht", span: 4 },
    { image: garden5, alt: "Het landhuis boven de stenen trappen en terrassen", span: "middle" },
    { image: garden6, alt: "Siergrassen en een kronkelend pad met het huis in de verte", span: 4 },
  ];
</script>

<Seo
  title="Landgoed & tuin"
  description="Historische buitenplaats Remmerstein: landhuis uit 1912, het sterrenbos en de rijksmonumentale tuin van D.F. Tersteeg."
/>

<Hero>
  {#snippet media()}
    <img src={heroPreview} alt="" class="absolute inset-0 size-full scale-110 object-cover blur-xl" />
    <enhanced:img
      src="#lib/assets/home/house-front.jpg"
      alt="Het landhuis met rieten dak achter siergrassen en borders"
      sizes="100vw"
      fetchpriority="high"
      loading="eager"
      class="absolute inset-0 size-full object-cover"
    />
  {/snippet}
  <h1 class="text-hero">Landgoed & Tuin</h1>
</Hero>

<section class="bg-cream px-gutter py-section">
  <Facts facts={["18e-eeuwse\noorsprong", "Landhuis\nuit 1912", "Duiventoren\n& sterrenbos"]} />

  <div class="column mt-f55 flex flex-col gap-f34">
    <p class="dropcap">
      De historische buitenplaats Remmerstein werd gesticht in de achttiende eeuw. De gronden liggen op een uitloper van
      de oostelijke helling van de Utrechtse Heuvelrug. Aan het einde van de 18de eeuw werd het oude huis aan de andere
      kant van de Oude Veensegrindweg afgebroken. Op dezelfde plaats staat nu een Duiventoren.
    </p>

    <enhanced:img
      loading="lazy"
      src="#lib/assets/estate/coat-of-arms.png"
      alt="Familiewapen met twee gouden leeuwen en de wapenspreuk Craignez Honte"
      sizes="(min-width: 40rem) 400px, 80vw"
      class="mx-auto w-full max-w-89 mix-blend-multiply"
    />

    <div class="space-y-f21">
      <p>
        Het sterrenbos met de Paasheuvel en de lanenstelsels bleven behouden. Eén van de hoofdlanen loopt vanaf de plaats
        van het oude huis, waar thans de duiventoren staat, tegen de Paasheuvel op.
      </p>
      <p>
        In 1912 werd een nieuw landhuis gebouwd naar ontwerp van architect S. de Clerq (1876–1962). Het landhuis ademt de
        invloed van de arts en craft beweging. De Clercq was een fan van architect Berlage. De Clerq wilde het ambacht van
        het bouwen laten spreken. Het ambacht is de schoonheid. Op elke gevel is er wel iets bijzonders te ontdekken
        waarbij het ambacht spreekt.
      </p>
    </div>

    <enhanced:img
      loading="lazy"
      src="#lib/assets/estate/etching.jpg"
      alt="Oude ets van Het Huis Remmerstein"
      sizes="(min-width: 40rem) 620px, 100vw"
      class="reveal w-full rounded-image shadow-card"
    />

    <p>
      Het landhuis is midden op 18de -eeuwse laan, een zichtas, gebouwd. Naar de oostkant is het de oprit aan de westkant
      lijdt de laan de heuvel op het bos in. Het landhuis heeft een geknikte plattegrond met een asymmetrische indeling. De
      situering en plattegrond vloeien voort uit de ligging van het huis in relatie tot de omgeving.
    </p>

    <enhanced:img
      loading="lazy"
      src="#lib/assets/estate/medallion.jpg"
      alt="Ronde sepiatekening van Rhenen gezien vanaf de rivier"
      sizes="(min-width: 40rem) 400px, 80vw"
      class="reveal mx-auto w-full max-w-89 rounded-full shadow-card"
    />

    <p>
      Het huis wordt omgeven door een geometrische tuin in de nieuw architectonische tuinstijl, ontworpen door
      tuinarchitect D.F. Tersteeg. De terrassen zijn op het zuidoosten georiënteerd mede vanwege een zichtlijn op de
      Gelderse Vallei. Waarbij het gebruik heeft gemaakt van de natuurlijk hoogteverschillen van het smeltwater dal.
    </p>

    <enhanced:img
      loading="lazy"
      src="#lib/assets/estate/tower.jpg"
      alt="Ronde bakstenen toren aan het einde van een houten brug over het water"
      sizes="(min-width: 40rem) 620px, 100vw"
      class="reveal aspect-[1/1.272] w-full rounded-image object-cover shadow-card"
    />
  </div>
</section>

<section class="bg-forest px-gutter py-section">
  <div class="reveal mx-auto max-w-gallery rounded-card bg-cream p-f21 text-ink shadow-card md:p-f55">
    <div class="grid items-center gap-f34 lg:grid-golden-reverse lg:gap-f55">
      <div>
        <img src={rijksdienst} alt="Rijksdienst voor het Cultureel Erfgoed" width="300" height="119" class="mx-auto w-full max-w-75 mix-blend-multiply lg:mx-0" />
      </div>
      <div>
        <h2 class="text-heading max-md:text-[7.4vw]">Rijksmonumenten</h2>
        <p class="mt-f13">
          De tuin, het huis en haar opstallen zijn Rijksmonumenten. Het belang van het ensemble ligt met name in de eenheid
          tussen huis, tuin en de oudere zichtassen. Daarnaast heeft het architectuurhistorische waarde als zeldzaam
          voorbeeld van een goed bewaard gebleven tuin in de nieuwe architectonische tuinstijl. Ook is de tuin van belang
          vanwege de plaats in het oeuvre van tuinarchitect D.F. Tersteeg.
        </p>
        <MoreLink href={REGISTER} class="mt-f21 text-forest">Naar Rijksmonumentenregister</MoreLink>
      </div>
    </div>
  </div>
</section>

<section class="bg-cream px-gutter pt-section">
  <h2 class="column text-heading">Het Bos</h2>

  <div class="mx-auto mt-f34 grid max-w-gallery gap-f8 md:gap-f13 grid-golden">
    <enhanced:img
      loading="lazy"
      src="#lib/assets/estate/forest.jpg"
      alt="Kale beuken in het bos met een tapijt van rood blad"
      sizes="(min-width: 48rem) 740px, 62vw"
      class="h-55 w-full rounded-image object-cover md:h-[clamp(13rem,30vw,28rem)]"
    />
    <enhanced:img
      loading="lazy"
      src="#lib/assets/estate/forest-lane.jpg"
      alt="Laan door het bos met het huis in de verte"
      sizes="(min-width: 48rem) 460px, 38vw"
      class="h-55 w-full rounded-image object-cover md:h-[clamp(13rem,30vw,28rem)]"
    />
  </div>

  <div class="column mt-f34 space-y-f21">
    <p>
      Het bos is een essentieel onderdeel van het landgoed. Centraal in het boscomplex ligt het ‘Sterrenbos’,
      dat is aangelegd in de 18e eeuw. Op het hoogste punt ligt de ‘Paasheuvel’: een kunstmatig
      heuveltje dat is opgeworpen bovenop het natuurlijke hoogste punt ter plaatse. De Paasheuvel ligt precies op het
      kruispunt van vier lanen die onderdeel zijn van het Sterrenbos. Verscholen in het Sterrenbos ligt het voormalige
      zwembad, dat tegenwoordig fungeert als drinkplaats voor wild.
    </p>
    <p>
      Het rationele patroon van rechte lanen en de bosvakken (productiebos) daartussen was gebruikelijk in
      heidebebossingen uit de tweede helft van de 19e eeuw en komt ook elders op de Utrechtse Heuvelrug veelvuldig voor.
      Uit dezelfde periode dateren ook een aantal ‘slingerlanen’. Deze zijn aangelegd onder invloed
      van de voor die tijd gangbare landschappelijke stijl, waarmee landgoederen werden verfraaid.
    </p>
    <p>
      Het Remmersteinse bos is opengesteld via wegen en paden en sluit aan op de overige bossen op de Utrechtse Heuvelrug.
      Er wordt op diverse manieren gebruikgemaakt van het bos; er ligt een dicht netwerk aan paden om onder meer te wandelen
      en paard te rijden.
    </p>
  </div>
</section>

<section class="bg-cream px-gutter py-section">
  <h2 class="column text-heading">De Tuin</h2>

  <div class="column mt-f34 flex flex-col gap-f34">
    <div class="space-y-f21">
      <p>
        Martinus Cornelis was bosbouwer, maar ook een groot rozenliefhebber. Hij had onder andere de kwekerij ‘De
        Duiventoren’. Zijn liefde voor rozen is in de tuin terug te zien. Ook de liefde van zijn vrouw voor het plukken van
        bloemen.
      </p>
      <p>
        De Rijks monumentale tuin is ontworpen door tuinarchitect Dirk Frederik Tersteeg (1876-1942) in nauw overleg met de
        architect van het landhuis Samuel de Clerq. De tuin is de afgelopen 10 jaar helemaal gerestaureerd en is 1 van de
        top tuinen van Tersteeg
      </p>
    </div>

    <enhanced:img
      loading="lazy"
      src="#lib/assets/estate/tersteeg.jpg"
      alt="Zwart-witfoto van tuinarchitect D.F. Tersteeg aan zijn bureau"
      sizes="(min-width: 40rem) 620px, 100vw"
      class="reveal aspect-[1.618] w-full rounded-image object-cover shadow-card"
    />

    <div class="space-y-f21">
      <p>
        De architectonische tuinstijl is een strak, gestructureerd en aantrekkelijk vormgegeven tuinontwerp dat nauw
        aansluit bij de bouwstijl van het huis, waarbij huis en tuin een mooi geheel vormen. De tuin is een verlengstuk van
        het huis. Tersteeg wordt gezien als één van de eersten die op deze manier tuinen ontwierp begin twintigste eeuw in
        Nederland.
      </p>
      <p>
        Zodra je het terras betreedt voelt het alsof je een volgende kamer betreedt, een buitenkamer, omringd door muurtje
        en een strakke taxushaag. Net als het huis heeft elke kamer een menselijke maat. Dit komt door een belangrijk
        kenmerk van deze tuinstijl, namelijk de goede samenwerking tussen de architect van het huis en de tuinarchitect. Zo
        ontstond er één geheel van huis en tuin. Het resultaat is een mooi en logisch geheel van huis, tuin en omgeving
      </p>
    </div>

    <enhanced:img
      loading="lazy"
      src="#lib/assets/estate/border-plan.jpg"
      alt="Beplantingsplan van de eerste border rechts langs de pergola"
      sizes="(min-width: 40rem) 620px, 100vw"
      class="reveal w-full rounded-image shadow-card"
    />

    <div class="space-y-f21">
      <p>
        De Nieuwe Architectonische Tuinstijl kenmerkt zich door gemetselde muren, pergola’s, prieeltjes, strakke hagen,
        trappen, vijvers met stenen randen en hoogteverschillen. Deze elementen zorgen voor duidelijke vormen in de tuin en
        maken dat je vanuit het huis mooi naar buiten kunt kijken. Dit zie je ook terug in de tuin van Remmerstein.
      </p>
      <p>
        In 1912, het jaar waarin Remmerstein werd gebouwd, verscheen een boek van Gertrude Jekyll en Lawrence Weaver. Dit
        boek heet Gardens for small country houses en laat voorbeelden zien die lijken op de tuin van Remmerstein. Tersteeg
        liet zich waarschijnlijk door deze Engelse stijl inspireren. Vandaag de dag zijn de borders nog steeds geïnspireerd
        op de stijl van Jekyll echter wel aangepast aan het klimaat van nu. Ook andere Engelse invloeden zijn aanwijsbaar,
        zoals de bakstenen elementen en de terraswerking.
      </p>
    </div>
  </div>

  <Gallery photos={gallery} class="mt-f55" />
</section>
