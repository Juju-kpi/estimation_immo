import Link from "next/link";
import JsonLd, { faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import AdvisorBox from "@/components/AdvisorBox";
import { Byline, FaqList, Breadcrumb } from "@/components/SeoBits";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

const PATH = "/en/paris-pied-a-terre";
const TITLE = "Your Paris pied-à-terre: buy, keep, let or sell";
const DESC = "Owning a pied-à-terre in Paris: where to buy, the second home taxes, what the rules allow for letting, and when selling makes sense. Advice from a Paris agent.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: alternatesFor(PATH),
  openGraph: { images: [OG_IMAGE], title: `${TITLE} | SellMyHome`, description: DESC, url: `${SITE_URL}${PATH}`, locale: "en_US" },
};

const faq = [
  { q: "Which arrondissements suit a pied-à-terre?", a: "Buyers often look at the 1st to 8th and the 16th for their central or elegant addresses, the Marais (3rd and 4th) for its charm, and Saint-Germain (6th and 7th) for the Left Bank. A building with an elevator, a concierge and a quiet bedroom often matters more than the postcode." },
  { q: "What taxes does a second home owner pay in Paris?", a: "The property tax (taxe foncière), and the housing tax on second homes (taxe d'habitation), which Paris increases by 60%. If your French real estate is worth more than €1.3 million net, you may also be liable for the IFI wealth tax, which for non-residents covers French property only." },
  { q: "Can I let my pied-à-terre to tourists?", a: "Rarely. In Paris, letting a second home as short-term furnished accommodation requires a change of use with compensation, which is very costly and difficult to obtain. A main residence can be let for 90 nights a year at most. Longer furnished leases, including the one to ten month bail mobilité, remain possible." },
  { q: "Is rental income taxed in France for non-residents?", a: "Yes. Rental income from French property is taxable in France, with a minimum rate of 20% for non-residents, plus social charges. Your tax adviser will also check how it is treated in your country of residence." },
  { q: "When is it a good time to sell a pied-à-terre?", a: "When you visit less, when the running costs and taxes outweigh the pleasure, or when the market in your arrondissement is favourable. Marie gives you a reasoned valuation and a clear comparison between keeping, letting and selling, with no pressure." },
];

const options = [
  ["Keep it", "For regular stays, family use or a future return to France. Budget for the taxes, the service charges and someone to keep an eye on the apartment between visits."],
  ["Let it", "A furnished lease of one year, or a bail mobilité of one to ten months for professionals on assignment. Short-term tourist lets are, in practice, closed to second homes in Paris."],
  ["Sell it", "Freeing up capital, simplifying a succession or moving to a better suited home. The sale can be handled entirely from abroad, with signing by proxy."],
];

export default function Page() {
  return (<>
    <JsonLd data={faqSchema(faq)} />
    <JsonLd data={breadcrumbSchema([{ name: "Your Paris pied-à-terre", path: PATH }], "en")} />
    <main className="seo-page">
      <Breadcrumb items={[{ name: "Paris pied-à-terre" }]} lang="en" />
      <h1>Your Paris pied-à-terre: buy, keep, let or sell</h1>
      <Byline readingTime={6} updated="November 2026" lang="en" />
      <p className="seo-intro">
        A pied-à-terre in Paris is a place of your own in one of the world's most beautiful cities: a few rooms under a zinc roof, a balcony over a quiet street,
        a building with a gardienne who knows you. Owning one well means choosing the right address, understanding the French rules on taxes and letting,
        and knowing when to keep it, let it or sell it.
      </p>
      <div className="seo-cta-block">
        <Link href="/en/contact" className="primary-btn" data-track="pat_en_contact">Talk it through with Marie</Link>
      </div>

      <h2>Choosing the right address</h2>
      <p>
        For a pied-à-terre, the building often matters more than the arrondissement: an elevator, a concierge, good soundproofing, a bedroom on the courtyard side
        and a well managed co-ownership make day to day life easy when you are away for months. The most sought-after areas are the Marais, Saint-Germain,
        the 7th around the Invalides and the Eiffel Tower, and the quieter streets of the 8th and 16th.
      </p>
      <p>
        See prices for each area in our <Link href="/en/paris-property-prices">Paris prices by arrondissement</Link>, or the detailed pages for the
        {" "}<Link href="/en/paris-4th-arrondissement">4th</Link>, <Link href="/en/paris-6th-arrondissement">6th</Link> and <Link href="/en/paris-7th-arrondissement">7th</Link>.
      </p>

      <h2>The yearly costs of a second home</h2>
      <ul className="seo-list">
        <li><strong>Property tax (taxe foncière)</strong>, paid every year by the owner.</li>
        <li><strong>Housing tax on second homes (taxe d'habitation)</strong>, increased by <strong>60%</strong> in Paris.</li>
        <li><strong>IFI wealth tax</strong> if your French real estate is worth more than <strong>€1.3 million net</strong>.</li>
        <li><strong>Service charges</strong> for the building (concierge, elevator, upkeep) and any voted works.</li>
      </ul>

      <h2>Keep, let or sell</h2>
      <div className="etapes-grid">
        {options.map(([title, desc], i) => (
          <div key={title} className="etape-card">
            <span className="etape-num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="etape-titre">{title}</h3>
            <p className="etape-desc">{desc}</p>
          </div>
        ))}
      </div>
      <p className="prix-source">Paris rules on furnished tourist lets are strict and regularly tightened. Check the current rules with your notaire or the City of Paris before letting.</p>

      <AdvisorBox source="pat_en" title="A pied-à-terre to buy or to sell?" text="Marie helps you find the right building, looks after the purchase from start to finish, and when the time comes, sells it for you, even if you are on the other side of the Atlantic." />

      <h2>Questions about owning a pied-à-terre</h2>
      <FaqList faq={faq} />

      <div className="seo-internal-links">
        <p>Read next: <Link href="/en/buying-property-in-paris">Buying property in Paris</Link> · <Link href="/en/sell-paris-apartment-from-abroad">Selling from abroad</Link> · <Link href="/vendre-pied-a-terre-paris" hrefLang="fr">Version française</Link></p>
      </div>
    </main>
  </>);
}
