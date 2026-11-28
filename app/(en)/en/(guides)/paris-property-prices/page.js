import Link from "next/link";
import JsonLd, { faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import AdvisorBox from "@/components/AdvisorBox";
import PriceTable from "@/components/local/PriceTable";
import { Byline, FaqList, Breadcrumb } from "@/components/SeoBits";
import { PARIS } from "@/lib/locations";
import { enPath } from "@/lib/content/local";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

const PATH = "/en/paris-property-prices";
const TITLE = "Paris property prices in 2026 by arrondissement";
const DESC = "Price per square metre (and per square foot) in each of the 20 Paris arrondissements in 2026, in euros, with trends and what drives value street by street.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: alternatesFor(PATH),
  openGraph: { images: [OG_IMAGE], title: `${TITLE} | SellMyHome`, description: DESC, url: `${SITE_URL}${PATH}`, locale: "en_US" },
};

const ORD = (n) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);
const NOTES = [
  "Historic centre, Louvre, Palais-Royal", "Montorgueil, Sentier, covered passages", "Haut Marais, highly sought after",
  "Île Saint-Louis, Marais, premium", "Latin Quarter, Panthéon", "Saint-Germain-des-Prés, among the most expensive",
  "Eiffel Tower, Invalides, very residential", "Parc Monceau, Champs-Élysées", "Nouvelle Athènes, South Pigalle",
  "Canal Saint-Martin, rising fast", "Bastille, Oberkampf, lively", "Bercy, Nation, green and family oriented",
  "Butte-aux-Cailles, Gobelins, varied", "Montparnasse, Parc Montsouris, calm", "Largest arrondissement, family oriented",
  "Trocadéro, Passy, Auteuil: wide gaps", "Batignolles rising, Plaine Monceau premium", "Montmartre, strong potential",
  "Buttes-Chaumont, most accessible", "Belleville, Père-Lachaise, dynamic",
];

const rows = PARIS.map((l, i) => ({
  href: enPath(l),
  label: `Paris ${ORD(i + 1)}`,
  min: l.min,
  max: l.max,
  trend: l.trend === "hausse" ? "Rising" : "Stable",
  note: NOTES[i],
}));

const tableT = {
  head: ["Arrondissement", "Price range", "Trend 2026", "In a few words"],
  caption: "Older apartments in good condition, first half of 2026, price per",
  to: "to",
  unit: "Unit",
};

const faq = [
  { q: "What is the average price per square metre in Paris in 2026?", a: "The median price in Paris is around €9,700 to €9,800 per m² (roughly €900 per sq ft) in the first half of 2026, according to the notaires and the main observatories. Behind that figure lie wide gaps: from about €7,300 per m² in the 19th to more than €15,000 in the 6th." },
  { q: "Are Paris property prices falling in 2026?", a: "After the 2023 and 2024 correction (about 7% over two years), the market stabilised in 2025 and is rising slightly in 2026 (1 to 2% over a year depending on the source), helped by lower interest rates and the return of buyers." },
  { q: "How do I convert Paris prices to square feet?", a: "Divide the price per m² by 10.76 to get the price per square foot. Use the m² and sq ft buttons above the table to switch instantly. Prices are always shown in euros, the currency of every French sale." },
  { q: "Why do prices vary so much within one arrondissement?", a: "The floor, the light, the view, the building (Haussmann stone with a concierge or a 1970s residence), the energy rating and the exact street all matter. In the 16th, an apartment on rue de Passy can be worth 30 to 40% more than a comparable one near Porte de Saint-Cloud." },
];

export default function Page() {
  return (<>
    <JsonLd data={faqSchema(faq)} />
    <JsonLd data={breadcrumbSchema([{ name: "Paris property prices", path: PATH }], "en")} />
    <main className="seo-page">
      <Breadcrumb items={[{ name: "Paris property prices" }]} lang="en" />
      <h1>Paris property prices in 2026, arrondissement by arrondissement</h1>
      <Byline readingTime={4} updated="November 2026" lang="en" />
      <p className="seo-intro">
        How much does a home in Paris cost? This table gives the <strong>price ranges per square metre in each of the 20 arrondissements in 2026</strong>,
        based on official DVF sales data and Notaires du Grand Paris indicators. Switch to square feet if you prefer. These are averages:
        every home is different and deserves a personal valuation.
      </p>

      <h2>Prices in the 20 arrondissements</h2>
      <PriceTable rows={rows} t={tableT} />
      <p className="prix-source">Sources: DVF (Etalab), Notaires du Grand Paris, first half of 2026. Indicative ranges for older apartments in good condition. Select an arrondissement for its neighbourhoods and details.</p>

      <h2>How to read these figures</h2>
      <ul className="seo-list">
        <li><strong>Energy rating (DPE)</strong>: homes rated F or G now sell well below comparable homes rated C or D, and G rated homes can no longer be let.</li>
        <li><strong>Floor and elevator</strong>: a ground floor with no outdoor space is worth noticeably less than a high floor with an open view. Remember that the French 1st floor is the American 2nd floor.</li>
        <li><strong>The building</strong>: voted works, high service charges or a poorly maintained co-ownership weigh directly on the price.</li>
        <li><strong>The exact location</strong>: a quiet street or proximity to a park or market can add 5 to 15% to the arrondissement average.</li>
        <li><strong>Size</strong>: studios and one bedroom apartments show a higher price per m² than large apartments in the same area.</li>
      </ul>

      <h2>Where the market stands in 2026</h2>
      <p>
        After two years of correction, the Paris market stabilised in 2025 and is rising slightly in 2026. The north east (9th, 10th, 17th, 18th, 19th, 20th)
        is the most dynamic, while the prestige arrondissements (6th, 7th, 4th) remain the most expensive, with international buyers still very present.
        The Leggett network that Marie works with reaches these buyers directly.
      </p>

      <AdvisorBox source="prices_en" />

      <h2>Questions about Paris prices</h2>
      <FaqList faq={faq} />

      <div className="seo-internal-links">
        <p>Read next: <Link href="/en/buying-property-in-paris">Buying property in Paris</Link> · <Link href="/en/sell-paris-apartment-from-abroad">Selling from abroad</Link> · <Link href="/en/paris-pied-a-terre">Your Paris pied-à-terre</Link> · <Link href="/prix-m2-paris" hrefLang="fr">Version française</Link></p>
      </div>
    </main>
  </>);
}
