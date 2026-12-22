// Page « Marie Houlier » (/nous et /en/marie-houlier)
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb } from "@/components/SeoBits";
import { PARIS, IDF } from "@/lib/locations";
import { enPath, frPath } from "@/lib/content/local";
import { AGENT_NAME, PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL, EMAIL, YEARS_EXPERIENCE, GOOGLE_REVIEW_URL } from "@/lib/site";
import { LEGGETT as L } from "@/lib/legal";

const ORD = (n) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);

const C = {
  fr: {
    eyebrow: "Votre conseillère",
    role: `Conseillère immobilière affiliée Leggett · ${YEARS_EXPERIENCE} ans à Paris`,
    alt: "Marie Houlier, conseillère immobilière Leggett à Paris",
    paras: [
      `Depuis ${YEARS_EXPERIENCE} ans, j'accompagne la vente et l'achat de lieux singuliers à Paris et dans l'Ouest parisien : appartements haussmanniens, ateliers, maisons de ville, pied-à-terre. Je connais les immeubles, les rues, et ce qui fait qu'un bien se vend au juste prix.`,
      "Je travaille avec un nombre limité de clients pour rester disponible : c'est moi qui réponds au téléphone, qui visite, qui présente le bien et qui négocie, jusqu'à la signature chez le notaire.",
      "SellMyHome est simplement le moyen de me joindre directement. Grâce au réseau Leggett, votre bien est aussi présenté à une clientèle internationale.",
    ],
    valuesTitle: "Ma façon de travailler",
    values: [
      ["Une seule interlocutrice", "Du premier appel à la signature, vous savez toujours à qui parler. Pas de standard, pas de relais."],
      ["Une estimation honnête", "Mes chiffres s'appuient sur les ventes réelles de votre rue, pas sur un prix gonflé pour obtenir un mandat. Un bien bien estimé se vend plus vite, et mieux."],
      ["Discrétion et réseau", "Certains biens se vendent sans publicité. Le réseau Leggett touche des acquéreurs en France et à l'étranger, sans exposer votre adresse."],
    ],
    servicesTitle: "Ce que je fais pour vous",
    services: [
      ["/estimation", "Estimer votre bien", "Rappel sous 24 heures, visite si vous le souhaitez."],
      ["/vendre-a-paris", "Vendre un appartement ou une maison", "De la mise en valeur à l'acte chez le notaire."],
      ["/chasseur-paris", "Trouver le bien que vous cherchez", "Recherche sur mesure, biens confidentiels, négociation."],
      ["/vendre-appartement-paris-depuis-etranger", "Vendre depuis l'étranger", "Visites, offres et signature à distance."],
      ["/vendre-pied-a-terre-paris", "Vendre un pied-à-terre", "Garder, louer ou vendre : faire le bon choix."],
      ["/vendre-appartement-succession-paris", "Vendre un bien hérité", "Avec discrétion, en lien avec le notaire."],
    ],
    zonesTitle: "Où j'interviens",
    zonesText: "Les 20 arrondissements de Paris et les communes de l'Ouest et de l'Est parisien. Pour chaque secteur, les prix 2026 et ce qui fait la valeur d'un bien :",
    frameTitle: "Le cadre de mon activité",
    frameText: `J'exerce en agent commercial indépendant au sein de ${L.name}, réseau membre de la FNAIM. Chaque mandat que je vous propose est couvert par la carte professionnelle, la garantie financière et l'assurance de Leggett :`,
    frame: [
      ["Carte professionnelle", `${L.card}, délivrée par la ${L.cardCci}`],
      ["Garantie financière", `${L.guaranteeAmount}, ${L.guarantor}`],
      ["Responsabilité civile professionnelle", "MMA IARD"],
      ["Médiateur de la consommation", L.mediator],
    ],
    frameLinks: [["/mentions-legales", "Toutes les mentions légales"], [L.urlFr, "Le réseau Leggett Immobilier"]],
    review: ["Vous avez vendu ou acheté avec moi ?", "Laisser un avis Google"],
    ctaTitle: "Parlons de votre projet",
    ctaText: "Un appel suffit pour faire le point, sans engagement.",
    ctaButtons: [["/estimation", "Demander une estimation"], ["/contact", "M'écrire"]],
    english: ["/en/marie-houlier", "About Marie in English"],
  },
  en: {
    eyebrow: "Your Paris agent",
    role: `Leggett affiliated property agent · ${YEARS_EXPERIENCE} years in Paris`,
    alt: "Marie Houlier, Leggett property agent in Paris",
    paras: [
      `For ${YEARS_EXPERIENCE} years I have helped people sell and buy distinctive, elegant homes in Paris and its western suburbs: Haussmann apartments, artists' studios, town houses and pied-à-terre apartments. I know the buildings, the streets, and what makes a home sell at the right price.`,
      "I work with a limited number of clients so that I stay available: I answer the phone, visit, present the property and negotiate myself, all the way to the signing at the notaire's office. If you live abroad, I am your eyes and ears in Paris.",
      "SellMyHome is simply the way to reach me directly. Through the Leggett network, your property is also presented to international buyers.",
    ],
    valuesTitle: "How I work",
    values: [
      ["One person, start to finish", "From the first call to the signing, you always know who to talk to. No switchboard, no hand-offs."],
      ["An honest valuation", "My figures come from actual sales in your street, not an inflated price to win the listing. A well priced home sells faster, and better."],
      ["Discretion and reach", "Some homes sell without public advertising. The Leggett network reaches buyers in France and abroad without exposing your address."],
    ],
    servicesTitle: "What I do for you",
    services: [
      ["/en/valuation", "Value your property", "A call back within 24 hours, a visit if you wish."],
      ["/en/sell-paris-apartment-from-abroad", "Sell from abroad", "Viewings, offers and signing, all remotely."],
      ["/en/buying-property-in-paris", "Find the right home", "A tailored search, off-market homes, negotiation."],
      ["/en/paris-pied-a-terre", "Own a pied-à-terre", "Buy, keep, let or sell: the right choice for you."],
      ["/en/paris-property-prices", "Understand Paris prices", "All 20 arrondissements, per m² or per sq ft."],
      ["/en/contact", "Ask a question", "In English or French, at a time that suits you."],
    ],
    zonesTitle: "Where I work",
    zonesText: "All 20 arrondissements of Paris, plus the towns west and east of the city. Prices for 2026 and what drives value, area by area:",
    frameTitle: "The framework I work within",
    frameText: `I work as an independent agent with ${L.name}, a member of FNAIM, the French federation of estate agents. Every mandate I offer you is covered by Leggett's professional licence, financial guarantee and insurance:`,
    frame: [
      ["Professional licence", `${L.card}, issued by the CCI Dordogne`],
      ["Financial guarantee", `${L.guaranteeAmount}, ${L.guarantor}`],
      ["Professional liability insurance", "MMA IARD"],
      ["Consumer mediator", L.mediator],
    ],
    frameLinks: [["/en/legal-notice", "Full legal notice"], [L.urlEn, "The Leggett network"]],
    review: ["Have you sold or bought with me?", "Leave a Google review"],
    ctaTitle: "Let's talk about your plans",
    ctaText: "One call is enough to take stock, with no commitment, at a time that suits your time zone.",
    ctaButtons: [["/en/valuation", "Request a valuation"], ["/en/contact", "Write to me"]],
    english: ["/nous", "Lire en français"],
  },
};

export default function AboutPage({ lang = "fr" }) {
  const c = C[lang];
  const en = lang === "en";
  const zones = en
    ? PARIS.map((z, i) => [enPath(z), `Paris ${ORD(i + 1)}`])
    : [...PARIS, ...IDF].map((z) => [frPath(z), z.name]);
  return (
    <main className="lp ab">
      <section className="lp-hero ab-hero">
        <div className="lp-hero-text">
          <Breadcrumb items={[{ name: AGENT_NAME }]} lang={lang} />
          <p className="lp-eyebrow">{c.eyebrow}</p>
          <h1><span className="lp-h1-main">{AGENT_NAME}</span><span className="lp-h1-sub">{c.role}</span></h1>
          {c.paras.map((p) => <p key={p.slice(0, 20)} className="lp-intro">{p}</p>)}
          <div className="lp-actions">
            <a href={`tel:${PHONE}`} className="h2-btn" data-track={`about_tel_${lang}`}>{en ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} className="h2-btn h2-btn-outline" data-track={`about_mail_${lang}`}>{EMAIL}</a>
          </div>
        </div>
        <div className="lp-hero-media">
          <div className="lp-photo"><Image src="/marie-portrait.jpg" alt={c.alt} fill loading="eager" quality={75} sizes="(max-width: 960px) 100vw, 46vw" /></div>
          <div className="lp-pricecard ab-card">
            <Image src="/logo_leggett_svg.png" alt="Leggett International Real Estate" width={180} height={23} style={{ height: "auto" }} />
          </div>
        </div>
      </section>

      <section className="lp-band">
        <div className="lp-section">
          <h2>{c.valuesTitle}</h2>
          <div className="lp-quartiers ab-values">
            {c.values.map(([t, d]) => <div key={t} className="lp-quartier"><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="lp-section">
        <h2>{c.servicesTitle}</h2>
        <ul className="h2-sit-list ab-services">
          {c.services.map(([href, title, desc]) => (
            <li key={href}>
              <Link href={href} className="h2-sit">
                <span className="h2-sit-text"><span className="h2-sit-title">{title}</span><span className="h2-sit-desc">{desc}</span></span>
                <span className="h2-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="lp-band">
        <div className="lp-section">
          <h2>{c.zonesTitle}</h2>
          <p className="lp-source">{c.zonesText}</p>
          <ul className="ab-zones">{zones.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </div>
      </section>

      <section className="lp-section ab-frame">
        <h2>{c.frameTitle}</h2>
        <p className="lp-source">{c.frameText}</p>
        <dl className="ab-frame-list">
          {c.frame.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <p className="ab-frame-links">
          <Link href={c.frameLinks[0][0]}>{c.frameLinks[0][1]}</Link>
          {" · "}
          <a href={c.frameLinks[1][0]} target="_blank" rel="noopener">{c.frameLinks[1][1]}</a>
        </p>
        <p className="ab-frame-links">{c.review[0]} <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener" data-track={`about_avis_${lang}`}>{c.review[1]}</a></p>
      </section>

      <section className="lp-cta">
        <div className="lp-section lp-cta-inner">
          <Image src="/marie-seine.jpg" alt="" width={120} height={120} className="lp-cta-face" />
          <div className="lp-cta-text"><h2>{c.ctaTitle}</h2><p>{c.ctaText}</p></div>
          <div className="lp-cta-actions">
            <Link href={c.ctaButtons[0][0]} className="h2-btn h2-btn-light">{c.ctaButtons[0][1]}</Link>
            <Link href={c.ctaButtons[1][0]} className="lp-cta-phone ab-cta-link">{c.ctaButtons[1][1]}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
