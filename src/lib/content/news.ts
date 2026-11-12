import type { Picture } from "vite-imagetools";
import openTuindag2025 from "#lib/assets/news/open-tuindag-2025.png?enhanced&w=2000;1600;1200;900;600;400";
import openTuindag2026 from "#lib/assets/news/open-tuindag-2026.png?enhanced&w=2000;1600;1200;900;600;400";
import tuinVanDeMaand from "#lib/assets/news/tuin-van-de-maand.jpg?enhanced&w=2000;1600;1200;900;600;400";

export type NewsItem = {
  /** ISO date. Add new items at the top of the list. */
  date: string;
  title: string;
  quote?: string;
  body?: string;
  link?: { label: string; href: string };
  image: Picture;
  alt: string;
};

export const news: NewsItem[] = [
  {
    date: "2026-06-13",
    title: "Open tuindag 2026",
    body: "Zoals elk jaar voorgaand stellen wij ook in 2026 onze tuin weer open voor bezoek. Dit zal gebeuren op de 2e zaterdag van juni (13 juni) en wij kijken ernaar uit om jullie te mogen ontvangen!",
    image: openTuindag2026,
    alt: "Poster Remmerstein Open Tuindag. Zaterdag 13 juni 2026, van 10:00 tot 15:30. Kom je verwonderen in de rijksmonumentale tuin van tuinarchitect D.F. Tersteeg die in 1912 ontworpen is. De entree kost €7,50 inclusief een drankje en voor kinderen is het gratis. Parkeren: volg de aanwijzingen. In samenwerking met IVN Natuur Werkt!",
  },
  {
    date: "2025-09-01",
    title: "Tuin van de maand",
    quote: "“Het bos als een warme sjaal om de hals, uitkijkend over velden naar de Grebbeberg”",
    body: "De Open Tuinen Commissie van de  Nederlandse Tuinenstichting koos voor de maand september voor Landgoed Remmerstein, gelegen in Rhenen in de provincie Utrecht (Open Tuinengids 2025, nummer 218)",
    link: { label: "Leer meer", href: "https://www.tuinenstichting.nl/nieuws/landgoed-remmerstein-rhenen/" },
    image: tuinVanDeMaand,
    alt: "Beplantingsplan van de eerste border rechts langs de pergola",
  },
  {
    date: "2025-06-14",
    title: "Open tuindag 2025",
    image: openTuindag2025,
    alt: "Poster Remmerstein Open Tuindag. Zaterdag 14 juni, van 10:30 tot 16:00. Kom je verwonderen in de rijksmonumentale tuin van tuinarchitect D.F. Tersteeg die in 1912 ontworpen is. De entree kost €7,50 inclusief een drankje en voor kinderen is het gratis. Parkeren: volg de aanwijzingen.",
  },
];
