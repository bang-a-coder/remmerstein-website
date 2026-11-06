export type Offer = {
  id: string;
  eyebrow: string;
  title: string;
  facts: string[];
  body: string[];
};

const ROOMS = "De Tuinkamer, Morning\nRoom & Dining Room";
const GROUNDS = "Tuin &\nbos toegang";

export const offers: Offer[] = [
  {
    id: "huwelijken",
    eyebrow: "Een speciale locatie voor de speciaalste dag",
    title: "Huwelijken",
    facts: ["Tot 60 gasten", ROOMS, GROUNDS, "Catering via lokale\npartners (10% kurkgeld)", "Vanaf €800,-"],
    body: [
      "Remmerstein is een onvergetelijke huwelijkslocatie in het hart van Nederland. De prachtige tuin ontworpen door D.F. Tersteeg bestaat uit verschillende terrassen die elk hun eigen charme hebben. Het bos valt als een warme sjaal in de nek van het huis en tuin. Dit samen creëert een werkelijk betoverende ervaring dat het landgoed onderscheidt van andere locaties.",
      "Voor de ceremonie hebben wij verschillende unieke locaties beschikbaar. Van de Tuinkamer in het Grote Huis, tot aan de Bellagio en het Achterhof. Na de ceremonie kan er worden genoten van de tuin met drankjes en hapjes op het Terras of een diner in de in de Voortuin of in de Dining Room.",
    ],
  },
  {
    id: "meetings",
    eyebrow: "Focusgesprekken, PR events, heidagen en meer",
    title: "Evenementen & Meetings",
    facts: ["Tot 60 gasten", ROOMS, GROUNDS, "Catering via\nlokale partners", "Vanaf €500,-"],
    body: [
      "Een inspirerende locatie als geen ander. In het Grote Huis hebben wij 2 locaties die gebruikt kunnen worden voor Meetings en Seminars.",
      "De Tuinkamer met plek voor 40-60 zitplaatsen en de Dining Room met plek voor 20 zitplaatsen. De tuin kan bewandeld worden om verder geïnspireerd te worden, maar ook om tot rust te komen met een drankje nadien. Het is een ideale locatie voor vergaderingen, PR evenementen, heidagen en meer.",
      "Wij werken samen met lokale cateraars om ook een heerlijke culinaire ervaring teweeg te brengen die bij uw wensen aansluit. Van sandwiches voor de lunch tot een meerdere gangen menu met wijn pairings, het is allemaal mogelijk.",
    ],
  },
  {
    id: "tuinbezoek",
    eyebrow: "Genieten in de prachtige tuin van Remmerstein",
    title: "Tuinbezoek",
    facts: ["Tot 30 gasten", "Tuin", "Koffie & thee\ninbegrepen", "Vanaf €100,-"],
    body: [
      "Naast onze jaarlijkse open tuindag zijn wij ook het hele jaar geopend voor privégroepen die de tuin willen komen bewonderen. De tuin zelf is ontworpen door D.F. Tersteeg in de architectonische tuinstijl.",
      "Bij een bezoek aan de tuin wordt u ontvangen door onze gastvrouw en een vrijwilliger die u een rondleiding door de tuin geeft en er alles over kan vertellen. De prijs bedraagt €10 per persoon en is inclusief een drankje.",
    ],
  },
  {
    id: "film",
    eyebrow: "Breng uw verhaal tot leven",
    title: "Film & Fotografie",
    facts: ["Tot 6 personen", ROOMS, GROUNDS, "Zoals gezien in\nHet Geheugenspel", "Vanaf €150,-"],
    body: [
      "Een eeuwenoud landgoed met een vooroorlogs landhuis en een monumentale tuin. Een betere locatie om uw verhaal vast te leggen is moeilijk in te beelden. Naast huwelijksfotografie worden er ook vaak familieshoots gedaan op het landgoed. Tevens zijn er ook mogelijkheden om te filmen.",
      "Wij kunnen dag-shoots of meerdere daagse shoots allemaal accommoderen. Wij hebben meerdere locaties op het landgoed die geschikt zijn voor een brede hoeveelheid scenario's.",
    ],
  },
];
