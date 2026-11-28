import Link from "next/link";
import JsonLd, { faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import AdvisorBox from "@/components/AdvisorBox";
import { Byline, FaqList, Breadcrumb } from "@/components/SeoBits";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

const PATH = "/vendre-pied-a-terre-paris";
const TITLE = "Vendre un pied-à-terre à Paris : garder, louer ou vendre";
const DESC = "Pied-à-terre ou résidence secondaire à Paris : surtaxe de 60 %, règles de location, fiscalité de la plus-value. Comment choisir entre garder, louer ou vendre.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: alternatesFor(PATH),
  openGraph: { images: [OG_IMAGE], title: `${TITLE} | SellMyHome`, description: DESC, url: `${SITE_URL}${PATH}`, locale: "fr_FR" },
};

const faq = [
  { q: "Quelle est la surtaxe sur les résidences secondaires à Paris ?", a: "Paris applique la majoration maximale de 60 % à la taxe d'habitation sur les résidences secondaires. Elle s'ajoute à la taxe foncière, ce qui alourdit nettement le coût annuel d'un pied-à-terre peu occupé." },
  { q: "Peut-on louer son pied-à-terre en location touristique ?", a: "En pratique, très difficilement. À Paris, louer une résidence secondaire en meublé de courte durée suppose un changement d'usage avec compensation, coûteux et rarement accordé. Une résidence principale peut être louée aux touristes 90 nuits par an au maximum. Le bail meublé d'un an ou le bail mobilité de 1 à 10 mois restent possibles." },
  { q: "Comment est imposée la plus-value sur un pied-à-terre ?", a: "Une résidence secondaire n'est pas exonérée comme une résidence principale : la plus-value est imposée à 19 %, plus 17,2 % de prélèvements sociaux, avec des abattements selon la durée de détention (exonération d'impôt sur le revenu après 22 ans, de prélèvements sociaux après 30 ans). Une surtaxe s'applique au-delà de 50 000 € de plus-value. Des exonérations existent sous conditions, notamment en cas de réinvestissement dans une résidence principale ou pour certains non-résidents : le notaire vérifie votre situation." },
  { q: "Je vis à l'étranger : puis-je vendre sans revenir ?", a: "Oui. Marie organise les visites, transmet les offres et coordonne avec le notaire une procuration, qui peut être établie à distance par visioconférence. Vous suivez tout depuis chez vous." },
  { q: "Faut-il vendre meublé ou vide ?", a: "Un pied-à-terre se vend souvent mieux vide et légèrement mis en valeur, pour que les acheteurs se projettent. Pour un studio d'investissement ou une clientèle internationale, laisser un mobilier de qualité peut être un atout. Marie vous conseille selon le bien et la cible." },
];

const options = [
  ["Garder", "Pour des séjours réguliers, un usage familial ou un retour à Paris. Prévoir la taxe foncière, la taxe d'habitation majorée de 60 %, les charges et quelqu'un pour veiller sur l'appartement."],
  ["Louer", "Bail meublé d'un an, ou bail mobilité de 1 à 10 mois pour des personnes en mission ou en formation. La location touristique de courte durée est, à Paris, pratiquement fermée aux résidences secondaires."],
  ["Vendre", "Libérer un capital, simplifier une succession, financer un autre projet. La vente peut être menée entièrement à distance, avec signature par procuration."],
];

export default function Page() {
  return (<>
    <JsonLd data={faqSchema(faq)} />
    <JsonLd data={breadcrumbSchema([{ name: "Vendre à Paris", path: "/vendre-a-paris" }, { name: "Vendre un pied-à-terre", path: PATH }])} />
    <main className="seo-page">
      <Breadcrumb items={[{ name: "Vendre à Paris", path: "/vendre-a-paris" }, { name: "Pied-à-terre" }]} />
      <h1>Vendre un pied-à-terre à Paris : garder, louer ou vendre</h1>
      <Byline readingTime={5} updated="novembre 2026" />
      <p className="seo-intro">
        Un pied-à-terre à Paris, c'est un lieu à soi dans une ville unique : quelques pièces sous les toits, un balcon sur une rue calme, une gardienne qui vous connaît.
        Mais quand les séjours s'espacent, la question se pose : <strong>le garder, le louer ou le vendre</strong> ? Surtaxe parisienne, règles de location et fiscalité de la
        plus-value pèsent dans la décision. Voici de quoi trancher sereinement.
      </p>
      <div className="seo-cta-block">
        <Link href="/estimation" className="primary-btn" data-track="pat_fr_estimation">Faire estimer mon pied-à-terre</Link>
      </div>

      <h2>Ce que coûte un pied-à-terre chaque année</h2>
      <ul className="seo-list">
        <li><strong>Taxe foncière</strong>, due chaque année par le propriétaire.</li>
        <li><strong>Taxe d'habitation sur les résidences secondaires</strong>, majorée de <strong>60 %</strong> à Paris.</li>
        <li><strong>Impôt sur la fortune immobilière (IFI)</strong> si votre patrimoine immobilier net dépasse <strong>1,3 million d'euros</strong>.</li>
        <li><strong>Charges de copropriété</strong> (gardienne, ascenseur, entretien) et travaux votés.</li>
      </ul>

      <h2>Garder, louer ou vendre</h2>
      <div className="etapes-grid">
        {options.map(([title, desc], i) => (
          <div key={title} className="etape-card">
            <span className="etape-num">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="etape-titre">{title}</h3>
            <p className="etape-desc">{desc}</p>
          </div>
        ))}
      </div>
      <p className="prix-source">Les règles parisiennes sur la location meublée touristique sont strictes et régulièrement renforcées. Vérifiez les règles en vigueur auprès de votre notaire ou de la Ville de Paris avant de louer.</p>

      <h2>Vendre au bon prix</h2>
      <p>
        Un pied-à-terre se vend souvent à une clientèle proche de la vôtre : cadres en mobilité, Français de l'étranger, acquéreurs internationaux qui cherchent
        un immeuble avec ascenseur, gardienne et une chambre au calme. Grâce au réseau Leggett, Marie présente votre bien à ces acheteurs, en France comme à l'étranger,
        et s'appuie sur les ventes réelles de votre rue pour fixer un prix juste. Consultez les <Link href="/prix-m2-paris">prix au m² des 20 arrondissements</Link>.
      </p>

      <AdvisorBox source="pat_fr" title="Un pied-à-terre à vendre ?" text="Marie vous donne une estimation argumentée et une comparaison claire entre garder, louer et vendre, sans pression. Si vous vivez loin, elle s'occupe de tout sur place." />

      <h2>Questions fréquentes sur le pied-à-terre</h2>
      <FaqList faq={faq} />

      <div className="seo-internal-links">
        <p>À lire aussi : <Link href="/vendre-appartement-paris-depuis-etranger">Vendre depuis l'étranger</Link> · <Link href="/vendre-appartement-loue-paris">Vendre un appartement loué</Link> · <Link href="/frais-notaire-paris">Frais de notaire</Link> · <Link href="/en/paris-pied-a-terre" hrefLang="en">In English</Link></p>
      </div>
    </main>
  </>);
}
