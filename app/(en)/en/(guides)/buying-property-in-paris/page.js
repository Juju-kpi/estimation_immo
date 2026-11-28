import Link from "next/link";
import JsonLd, { faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import AdvisorBox from "@/components/AdvisorBox";
import { Byline, FaqList, Breadcrumb } from "@/components/SeoBits";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

const PATH = "/en/buying-property-in-paris";
const TITLE = "Buying property in Paris: the process, step by step";
const DESC = "How buying a home in Paris works: the offer, the preliminary contract, the notaire, closing costs, mortgages for non-residents and the pitfalls to avoid, with a local agent.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: alternatesFor(PATH),
  openGraph: { images: [OG_IMAGE], title: `${TITLE} | SellMyHome`, description: DESC, url: `${SITE_URL}${PATH}`, locale: "en_US" },
};

const faq = [
  { q: "Can a foreigner buy property in Paris?", a: "Yes, there is no restriction on foreign buyers in France, whether or not you live in the country. The process is the same as for a French buyer, and every step can be completed remotely by proxy." },
  { q: "How much are closing costs in Paris?", a: "For an older property, budget around 7 to 8% of the price for transfer taxes, the notaire's fees and disbursements, paid by the buyer. They are much lower for a new build. The agent's fee is usually included in the advertised price." },
  { q: "What is the cooling-off period?", a: "After signing the preliminary contract, the buyer has a 10-day cooling-off period during which they can withdraw without giving a reason and recover the deposit." },
  { q: "Can non-residents get a French mortgage?", a: "Yes, French and international private banks lend to non-residents, usually with a larger down payment (often 20 to 30% or more) and proof of income. Some banks are reluctant to open accounts for US citizens because of FATCA reporting, so it pays to start early." },
  { q: "What is the loi Carrez area?", a: "The certified private floor area of an apartment, measured under strict rules. If the real area is more than 5% smaller than stated in the deed, the buyer can claim a proportional price reduction within one year." },
  { q: "Do I need my own notaire?", a: "You may choose your own notaire at no extra cost: the fees are shared between the buyer's and the seller's notaires. The notaire is a public official who checks the title, collects taxes and records the sale." },
];

const steps = [
  ["01", "Your brief", "Neighbourhoods, budget, size, floor, light, building: we set the criteria together in a first call, at a time that suits your time zone."],
  ["02", "The search, including off-market homes", "Marie draws on her network of agents, notaires and owners to find homes before they are publicly listed, and screens every listing for you."],
  ["03", "Viewings, in person or by video", "Marie visits first, sends photos, videos and an honest opinion, then organises your visits for the homes worth the trip."],
  ["04", "Price analysis and offer", "Each home is compared with recent sales in the street (official DVF data) so you offer the right price, in writing."],
  ["05", "Preliminary contract", "The compromis or promesse de vente is signed, a deposit of about 5 to 10% is held by the notaire and the 10-day cooling-off period begins."],
  ["06", "Final deed and keys", "About three months later, the acte authentique is signed at the notaire's office, in person or by proxy, and you receive the keys."],
];

export default function Page() {
  return (<>
    <JsonLd data={faqSchema(faq)} />
    <JsonLd data={breadcrumbSchema([{ name: "Buying property in Paris", path: PATH }], "en")} />
    <main className="seo-page">
      <Breadcrumb items={[{ name: "Buying property in Paris" }]} lang="en" />
      <h1>Buying property in Paris, step by step</h1>
      <Byline readingTime={6} updated="November 2026" lang="en" />
      <p className="seo-intro">
        Finding the right home in Paris takes time, contacts and a fine knowledge of each street. Whether you are relocating, coming home after years abroad
        or looking for a pied-à-terre, Marie Houlier searches on your behalf, visits for you, negotiates the price and stays with you until the keys are in your hand.
      </p>
      <div className="seo-cta-block">
        <Link href="/en/contact" className="primary-btn" data-track="buy_en_contact">Describe what you are looking for</Link>
      </div>

      <h2>How buying works in France</h2>
      <div className="etapes-grid">
        {steps.map(([n, title, desc]) => (
          <div key={n} className="etape-card">
            <span className="etape-num">{n}</span>
            <h3 className="etape-titre">{title}</h3>
            <p className="etape-desc">{desc}</p>
          </div>
        ))}
      </div>

      <h2>Good to know before you buy</h2>
      <ul className="seo-list">
        <li><strong>Floors are counted differently</strong>: the French ground floor (rez-de-chaussée) is the American first floor, so the French 2nd floor is the American 3rd. The 2nd floor, the étage noble, often has the balcony and the highest ceilings.</li>
        <li><strong>Closing costs</strong>: around 7 to 8% of the price for an older property, paid by the buyer on top of the price.</li>
        <li><strong>Energy rating (DPE)</strong>: G rated homes can no longer be let since 2025, F rated homes from 2028. Factor in the cost of works.</li>
        <li><strong>The building</strong>: read the minutes of the last co-ownership meetings for voted works, and check the service charges.</li>
        <li><strong>Second home taxes</strong>: Paris increases the housing tax on second homes by 60%, and the IFI wealth tax may apply above €1.3 million of net French real estate.</li>
        <li><strong>Short-term lets</strong>: in Paris, a main residence can be let to tourists for 90 nights a year at most; a second home, in practice, not at all.</li>
      </ul>

      <AdvisorBox source="buy_en" title="Looking for a home in Paris?" text="Tell Marie what you are looking for. She knows the buildings, the streets and the prices, sees homes before they are listed and negotiates in your interest, in English or French." />

      <h2>Questions about buying in Paris</h2>
      <FaqList faq={faq} />

      <div className="seo-internal-links">
        <p>Read next: <Link href="/en/paris-property-prices">Paris prices by arrondissement</Link> · <Link href="/en/paris-pied-a-terre">Owning a pied-à-terre</Link> · <Link href="/en/paris-7th-arrondissement">The 7th arrondissement</Link> · <Link href="/chasseur-paris" hrefLang="fr">Version française</Link></p>
      </div>
    </main>
  </>);
}
