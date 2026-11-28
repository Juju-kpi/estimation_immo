import Link from "next/link";
import JsonLd, { faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import AdvisorBox from "@/components/AdvisorBox";
import { Byline, FaqList, Breadcrumb } from "@/components/SeoBits";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

const PATH = "/en/sell-paris-apartment-from-abroad";
const TITLE = "Selling your Paris apartment from abroad";
const DESC = "Living in the US, the UK or elsewhere? Sell your Paris apartment without flying in: valuation, viewings, offers, signing by proxy and the tax rules for non-residents.";

export const metadata = {
  title: TITLE,
  description: DESC,
  alternates: alternatesFor(PATH),
  openGraph: { images: [OG_IMAGE], title: `${TITLE} | SellMyHome`, description: DESC, url: `${SITE_URL}${PATH}`, locale: "en_US" },
};

const faq = [
  { q: "Can I sell my Paris apartment without coming to France?", a: "Yes. The valuation, listing, viewings and negotiation are handled on the spot by your agent, and you can sign both the preliminary contract and the final deed by proxy. Since 2020, French notaires can also draw up the proxy remotely through a secure video call." },
  { q: "How do I sign the deed from abroad?", a: "Usually by power of attorney: you authorise someone, often a clerk at the notaire's office, to sign on your behalf. It can be drawn up remotely by a French notaire by video, or signed before a notary or a French consulate in your country, with an apostille and a translation where needed." },
  { q: "What tax does a non-resident pay when selling in Paris?", a: "The capital gain is taxed in France at 19%, plus social charges of 17.2%, reduced to 7.5% if you are covered by the social security system of an EU or EEA country, Switzerland or the UK. A surtax applies to gains above €50,000. Taper relief depends on how long you have owned the property (no income tax after 22 years, no social charges after 30 years). The notaire calculates and pays the tax out of the sale price." },
  { q: "Do I need a tax representative in France?", a: "If you live outside the EU and the EEA, a tax representative accredited by the French tax authorities is generally required when the price exceeds €150,000 and a gain is taxable. Your notaire tells you whether it applies to you and can recommend one." },
  { q: "I am a US citizen. Do I also report the sale in the United States?", a: "Yes, US citizens and residents report the sale to the IRS. Under the France and United States tax treaty, French tax paid on the gain generally gives rise to a foreign tax credit. A cross-border tax adviser can confirm how it applies to you." },
  { q: "Who shows the apartment?", a: "Marie organises and attends every viewing, then reports back in detail: buyer feedback, level of interest, questions asked. You follow everything by phone, email or video, at times that suit your time zone." },
  { q: "How long does a sale from abroad take?", a: "The same as any Paris sale: usually two to three months to find the buyer, then about three months until the final deed. Simply allow a few weeks to set up the power of attorney, ideally as soon as an offer is accepted." },
];

const steps = [
  ["01", "A remote valuation, then a visit", "You describe the property online or by phone; Marie visits (with a relative, the gardienne or your keys) and presents a reasoned valuation by video call."],
  ["02", "Preparation without travelling", "Diagnostic reports, professional photos, light refreshing works: Marie coordinates the trades and sends you quotes and pictures before any decision."],
  ["03", "Marketing in France and abroad", "French property portals plus the Leggett network, which presents your home to British, Swiss, Belgian and American buyers, many of them used to buying remotely."],
  ["04", "Viewings and offers in real time", "A report after every viewing, offers passed on at once with advice on how to respond. You decide everything from home."],
  ["05", "Signing by proxy", "Preliminary contract, then the final deed: Marie coordinates the power of attorney with the notaire and the transfer of the proceeds to your account."],
];

export default function Page() {
  return (<>
    <JsonLd data={faqSchema(faq)} />
    <JsonLd data={breadcrumbSchema([{ name: "Selling from abroad", path: PATH }], "en")} />
    <main className="seo-page">
      <Breadcrumb items={[{ name: "Selling from abroad" }]} lang="en" />
      <h1>Selling your Paris apartment from abroad, without flying in</h1>
      <Byline readingTime={6} updated="November 2026" lang="en" />
      <p className="seo-intro">
        You live in New York, London, Geneva or further afield, and you own an apartment in Paris. You can sell it <strong>entirely remotely</strong>.
        What makes it work is a trusted person on the spot who handles viewings, negotiation and the notaire, and keeps you informed at every stage.
        That is exactly Marie Houlier's role, as an agent of the international Leggett network.
      </p>
      <div className="seo-cta-block">
        <Link href="/en/valuation" className="primary-btn" data-track="abroad_en_valuation">Request a remote valuation</Link>
      </div>

      <h2>A sale from abroad, step by step</h2>
      <div className="etapes-grid">
        {steps.map(([n, title, desc]) => (
          <div key={n} className="etape-card">
            <span className="etape-num">{n}</span>
            <h3 className="etape-titre">{title}</h3>
            <p className="etape-desc">{desc}</p>
          </div>
        ))}
      </div>

      <h2>The power of attorney: signing without being there</h2>
      <p>
        For the preliminary contract (<em>compromis</em> or <em>promesse de vente</em>) and for the final deed (<em>acte authentique</em>), you can give a
        <strong> power of attorney</strong> to someone who signs on your behalf. Since 2020, French notaires can draw it up <strong>remotely, through a secure video call</strong>;
        it can also be signed before a notary or a French consulate in your country, with an apostille and a translation where needed. Allow a few weeks
        and start as soon as an offer is accepted.
      </p>

      <h2>Tax for a non-resident seller</h2>
      <ul className="seo-list">
        <li><strong>Capital gains tax in France</strong>: 19% income tax plus 17.2% social charges, reduced to <strong>7.5%</strong> if you are covered by the social security of an EU or EEA country, Switzerland or the UK. A surtax applies to gains above €50,000.</li>
        <li><strong>Taper relief</strong>: no income tax after 22 years of ownership, no social charges after 30 years; other exemptions exist under conditions, for instance for a former main home.</li>
        <li><strong>Tax representative</strong>: generally required for residents outside the EU and the EEA when the price exceeds €150,000 and a gain is taxable.</li>
        <li><strong>Withheld at closing</strong>: the notaire calculates the tax and pays it on the day of the sale; you receive the net proceeds.</li>
        <li><strong>US citizens</strong>: the sale is also reported to the IRS, where French tax paid generally gives rise to a foreign tax credit under the tax treaty.</li>
      </ul>
      <p className="prix-source">These general rules do not replace advice from the notaire and a cross-border tax adviser, who take your situation and the applicable tax treaty into account.</p>

      <div className="seo-callout">
        <p><strong>An edge for the best price:</strong> through the Leggett network, your apartment is also presented to international buyers who are used to buying from a distance. For a home with character in a sought-after neighbourhood, these buyers often make the difference.</p>
      </div>

      <AdvisorBox source="abroad_en" title="Living abroad and selling in Paris?" text="Video, phone or email, at times that suit your time zone: Marie presents the valuation, runs the viewings and stays with you until the proceeds reach your account, without you having to travel." />

      <h2>Questions about selling from abroad</h2>
      <FaqList faq={faq} />

      <div className="seo-internal-links">
        <p>Read next: <Link href="/en/paris-property-prices">Paris prices by arrondissement</Link> · <Link href="/en/paris-pied-a-terre">Your Paris pied-à-terre: keep, let or sell</Link> · <Link href="/en/buying-property-in-paris">Buying property in Paris</Link> · <Link href="/vendre-appartement-paris-depuis-etranger" hrefLang="fr">Version française</Link></p>
      </div>
    </main>
  </>);
}
