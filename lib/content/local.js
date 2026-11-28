// Textes des pages locales (arrondissements et villes), en français et en anglais.
// Les données (prix, quartiers, bâti) viennent de lib/locations.js et lib/locations-en.js.
import { getLocation, shortName } from "@/lib/locations";
import { PARIS_EN } from "@/lib/locations-en";
import { enArrSlug } from "@/lib/routes";
import { AGENT_NAME, PHONE_DISPLAY } from "@/lib/site";

// Adresses de prestige : le titre parle d'« immobilier de prestige », les autres de « biens de caractère »
const PRESTIGE = new Set([
  "paris-1", "paris-2", "paris-3", "paris-4", "paris-5", "paris-6", "paris-7", "paris-8", "paris-9", "paris-16", "paris-17",
  "neuilly-sur-seine", "saint-cloud", "versailles", "saint-germain-en-laye", "vincennes", "saint-mande", "boulogne-billancourt",
]);
export const isPrestige = (loc) => PRESTIGE.has(loc.slug);

const nbsp = (s) => s.replace(/[   ]/g, " ");
const frNum = (n) => nbsp(n.toLocaleString("fr-FR"));
const enNum = (n) => n.toLocaleString("en-US");
const r5 = (n) => Math.round(n / 5000) * 5000;
const SQFT = 10.7639;

// Montant compact : 1,4 M€ / 655 k€ (fr) ; €1.4M / €655k (en)
const frShort = (n) => (n >= 1e6 ? `${String(Math.round(n / 1e4) / 100).replace(".", ",")} M€` : `${Math.round(n / 1e3)} k€`);
const enShort = (n) => (n >= 1e6 ? `€${Math.round(n / 1e4) / 100}M` : `€${Math.round(n / 1e3)}k`);
const frShortRange = (a, b) => (b < 1e6 ? `${Math.round(a / 1e3)} à ${frShort(b)}` : a >= 1e6 ? `${frShort(a).replace(" M€", "")} à ${frShort(b)}` : `${frShort(a)} à ${frShort(b)}`);
const enShortRange = (a, b) => `${enShort(a)} to ${enShort(b)}`;

const TYPES = [
  { m2: 25, fr: "Studio", en: "Studio" },
  { m2: 45, fr: "Deux pièces", en: "One bedroom" },
  { m2: 65, fr: "Trois pièces", en: "Two bedrooms" },
  { m2: 90, fr: "Quatre pièces", en: "Three bedrooms" },
  { m2: 130, fr: "Grand appartement", en: "Four bedrooms or more" },
];

const ORD = (n) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);
const arrNum = (loc) => Number(loc.slug.replace("paris-", ""));

// ——— chemins ———
export const frPath = (loc) => `/estimation-immobiliere/${loc.slug}`;
export const enPath = (loc) => (loc.kind === "paris" ? `/en/${enArrSlug(arrNum(loc))}` : null);
export const locFromEnSlug = (slug) => {
  const m = /^paris-(\d+)(st|nd|rd|th)-arrondissement$/.exec(slug);
  const loc = m ? getLocation(`paris-${Number(m[1])}`) : null;
  return loc && enArrSlug(arrNum(loc)) === slug ? loc : null;
};

// ——— formes courtes ———
const dansLe = (loc) => (loc.kind === "paris" ? `dans le ${shortName(loc)}` : `à ${loc.name}`);
const leX = (loc) => (loc.kind === "paris" ? `le ${shortName(loc)}` : loc.name);
const enName = (loc) => (loc.kind === "paris" ? `the ${ORD(arrNum(loc))}` : loc.name);
const enLabel = (loc) => (loc.kind === "paris" ? `${ORD(arrNum(loc))} arrondissement` : loc.name);
const RIVE_GAUCHE = new Set(["paris-5", "paris-6", "paris-7", "paris-13", "paris-14", "paris-15"]);
const PARIS_CENTRE = new Set(["paris-1", "paris-2", "paris-3", "paris-4"]);

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// ——— dictionnaire du gabarit ———
export const LOCAL_T = {
  fr: {
    valuationHref: "/estimation",
    buyHref: "/chasseur-paris",
    contactHref: "/contact",
    to: "à",
    priceLabel: "Prix au m², 1er semestre 2026",
    priceSub: "Appartements anciens",
    figuresAria: "Chiffres clés",
    quartiersEyebrow: "Les quartiers",
    sellTitle: "Ce qui fait le prix, immeuble par immeuble",
    sellCta: "Faire estimer mon bien",
    buyTitle: "Une adresse choisie avec soin",
    buyCta: "Confier ma recherche",
    typesEyebrow: "Ordres de grandeur",
    typesHead: ["Type de bien", "Surface type", "Fourchette indicative"],
    compareEyebrow: "Comparer",
    compareSub: "Fourchettes de prix au m², appartements anciens en bon état, premier semestre 2026.",
    stepsEyebrow: "Votre estimation",
    stepsTitle: "Avec Marie, étape par étape",
    steps: [
      ["Un premier échange", "Par téléphone ou en ligne, vous décrivez le bien, votre calendrier et vos contraintes, y compris depuis l'étranger."],
      ["L'étude de la rue", "Marie analyse les ventes réelles de la rue et de l'immeuble, la copropriété et le DPE."],
      ["Une fourchette sous 24 heures", "Argumentée et expliquée de vive voix, avec les ventes comparables."],
      ["La visite, si vous le souhaitez", "Pour intégrer ce que les données ne voient pas : lumière, vue, calme, finitions."],
      ["Vous décidez librement", "Aucune obligation de confier la vente, aucune relance insistante."],
    ],
    faqEyebrow: "Questions fréquentes",
    ctaText: `${AGENT_NAME} vous rappelle sous 24 heures, en toute discrétion. Premier échange sans engagement.`,
    ctaButton: "Prendre rendez-vous",
    relatedAria: "Pages liées",
    freeValuation: "Estimation gratuite et sans engagement",
  },
  en: {
    valuationHref: "/en/valuation",
    buyHref: "/en/buying-property-in-paris",
    contactHref: "/en/contact",
    to: "to",
    figuresAria: "Key figures",
    quartiersEyebrow: "Neighbourhoods",
    sellTitle: "What sets the price, building by building",
    sellCta: "Request a valuation",
    buyTitle: "An address chosen with care",
    buyCta: "Start my search",
    typesEyebrow: "Price guide",
    typesHead: ["Home", "Typical size", "Indicative range"],
    compareEyebrow: "Compare",
    compareSub: "Price ranges per m², older apartments in good condition, first half of 2026.",
    stepsEyebrow: "How it works",
    stepsTitle: "With Marie, step by step",
    steps: [
      ["A first conversation", "By phone or video, at a time that suits your time zone: the property, your timing, your constraints."],
      ["A close study of the street", "Marie reviews actual sales in the street and the building, the co-ownership and the energy rating."],
      ["A reasoned range within 24 hours", "Explained in person, in English or French, with the comparable sales."],
      ["A visit, if you wish", "To capture what data cannot see: light, view, quiet, finishes. Marie can visit on your behalf."],
      ["You decide freely", "No obligation to list with us, and no pushy follow-ups."],
    ],
    faqEyebrow: "Questions",
    ctaText: `${AGENT_NAME} answers your call herself, in English or French, at a time that suits your time zone. A confidential first conversation, with no commitment.`,
    ctaButton: "Book a call",
    relatedAria: "Related pages",
    freeValuation: "Free valuation with no commitment",
    goodEyebrow: "Good to know",
    goodTitle: "How Paris property really works",
    good: [
      ["Floors are counted differently", "The French 1st floor is the American 2nd floor. The 2nd floor, the étage noble, often has the balcony and the highest ceilings."],
      ["Closing costs", "On an older property, budget around 7 to 8% of the price for transfer taxes and notary fees, paid by the buyer. The notaire, a public official, handles the closing."],
      ["Sign without flying in", "The offer, the preliminary contract and the final deed can all be signed by proxy."],
      ["Second home taxes", "Paris adds a 60% surcharge to the housing tax on second homes. French property above €1.3 million net may fall under the IFI wealth tax."],
      ["Short-term lets", "In Paris, a main residence can be let to tourists for 90 nights a year at most."],
    ],
    switch: {
      label: "Price per",
      period: "first half of 2026",
      to: "to",
      sub: "Older apartments in good condition",
      unit: "Unit",
    },
  },
};

// ——— contenu français ———
export function frLocal(loc) {
  const prestige = isPrestige(loc);
  const isParis = loc.kind === "paris";
  const short = shortName(loc);
  const range = `${frNum(loc.min)} à ${frNum(loc.max)} €`;
  const typeRange = (m2) => `${frNum(r5(loc.min * m2))} à ${frNum(r5(loc.max * m2))} €`;
  const kind = prestige ? "Immobilier de prestige" : "Biens de caractère";
  const area = isParis ? (RIVE_GAUCHE.has(loc.slug) ? "Rive gauche" : "Rive droite") : loc.dept;
  return {
    crumb: loc.name,
    eyebrow: `${loc.cp} · ${area}`,
    h1: [`${kind} à ${loc.name}`, "Estimation, vente et achat"],
    intro: loc.intro,
    note: PARIS_CENTRE.has(loc.slug)
      ? `Le ${short} fait partie de Paris Centre, qui regroupe les 1er, 2e, 3e et 4e arrondissements depuis 2020 ; chacun conserve son propre marché immobilier.`
      : null,
    ctaSell: `Faire estimer mon bien ${dansLe(loc)}`,
    ctaBuy: `Acheter ${dansLe(loc)}`,
    range,
    trend: loc.trend === "hausse" ? "marché en hausse" : "marché stable",
    figures: [
      ["Prix au m²", range],
      ["Tendance 2026", loc.trend === "hausse" ? "En hausse" : "Stable"],
      ["Quatre pièces, 90 m²", `${frShortRange(r5(loc.min * 90), r5(loc.max * 90))}`],
      [isParis ? "Code postal" : loc.dept, loc.cp],
    ],
    quartiersEyebrow: `Les quartiers ${isParis ? "du " + short : "de " + loc.name}`,
    quartiersTitle: `${["", "", "Deux", "Trois", "Quatre", "Cinq"][loc.quartiers.length]} adresses, ${["", "", "deux", "trois", "quatre", "cinq"][loc.quartiers.length]} marchés`,
    quartiers: loc.quartiers.map(([n, d]) => [n.replace(/ \/ /g, ", "), d]),
    sellEyebrow: `Vendre ${dansLe(loc)}`,
    sell: [
      ["Ce qui pèse dans le prix", loc.vigilance],
      ["Le bâti", loc.bati],
      [null, "Marie compare votre bien aux ventes réelles de la rue pour fixer un prix juste, ni surévalué, ni bradé."],
    ],
    buyEyebrow: `Acheter ${dansLe(loc)}`,
    buy: [
      ["Qui achète", loc.acheteurs],
      ["Transports", loc.transports],
      [null, "Marie vous aide à choisir la rue, l'étage et l'immeuble, organise les visites et négocie pour vous. Les plus beaux biens partent souvent avant d'être publiés."],
    ],
    typesTitle: `Prix par type de bien ${dansLe(loc)}`,
    types: TYPES.map((t) => [t.fr, `${t.m2} m²`, typeRange(t.m2)]),
    source: `Fourchettes indicatives établies à partir des données publiques DVF et des indicateurs des Notaires du Grand Paris (1er semestre 2026), pour des appartements anciens en bon état.${isParis ? "" : " Les maisons s'estiment au cas par cas (terrain, état, exposition)."} Elles ne remplacent pas une estimation personnalisée.`,
    compareTitle: `${cap(leX(loc))} face à ses voisins`,
    faqTitle: `Vendre et acheter ${dansLe(loc)}`,
    ctaTitle: `Un bien ${dansLe(loc)} ? Parlons-en.`,
    faq: [
      {
        q: `Combien vaut un appartement ${dansLe(loc)} en 2026 ?`,
        a: `En 2026, les appartements anciens en bon état se négocient généralement entre ${frNum(loc.min)} et ${frNum(loc.max)} € le m² ${dansLe(loc)}, selon la rue, l'étage, l'état et le DPE. Pour un deux pièces de 45 m², cela représente un ordre de grandeur de ${typeRange(45)}. Une estimation personnalisée situe précisément votre bien dans cette fourchette.`,
      },
      ...loc.faq,
      {
        q: `Pouvez-vous m'accompagner pour acheter ${dansLe(loc)} ?`,
        a: `Oui. ${AGENT_NAME} définit avec vous la rue, l'étage et le type d'immeuble qui vous correspondent, présélectionne les biens, y compris ceux qui ne sont pas encore publiés, visite pour vous si vous êtes loin et négocie jusqu'à la signature chez le notaire.`,
      },
      {
        q: `Comment obtenir une estimation gratuite ${dansLe(loc)} ?`,
        a: `Remplissez le formulaire en ligne (3 minutes) ou appelez directement ${AGENT_NAME} au ${PHONE_DISPLAY}. Marie analyse les ventes récentes de votre secteur et vous rappelle sous 24 heures avec une fourchette argumentée. Si vous le souhaitez, elle se déplace ensuite pour affiner l'estimation. C'est gratuit et sans engagement.`,
      },
    ],
  };
}

export function frTitle(loc) {
  const kind = isPrestige(loc) ? "immobilier de prestige" : "biens de caractère";
  const c = [`${loc.name} : ${kind}, estimation et prix m²`, `${loc.name} : ${kind} et estimation`, `Estimation immobilière ${loc.name}`];
  return c.find((t) => t.length <= 60) || c[c.length - 1];
}

export function frDescription(loc) {
  const base = `Prix au m² ${loc.name} en 2026 : ${frNum(loc.min)} à ${frNum(loc.max)} €.`;
  const long = `${base} Vendre ou acheter un lieu singulier avec Marie Houlier, conseillère Leggett. Estimation gratuite, rappel sous 24 h.`;
  return long.length <= 158 ? long : `${base} Estimation gratuite avec Marie Houlier, conseillère Leggett, rappel sous 24 h.`;
}

// ——— contenu anglais (arrondissements parisiens) ———
export function enLocal(loc) {
  const e = PARIS_EN[loc.slug];
  const prestige = isPrestige(loc);
  const n = ORD(arrNum(loc));
  const range = `€${enNum(loc.min)} to €${enNum(loc.max)}`;
  const typeRange = (m2) => `€${enNum(r5(loc.min * m2))} to €${enNum(r5(loc.max * m2))}`;
  return {
    crumb: `${n} arrondissement`,
    eyebrow: `${loc.cp} · ${e.area}`,
    h1: [`${prestige ? "Luxury property" : "Homes with character"} in the ${n} arrondissement`, "Valuation, selling and buying"],
    intro: e.intro,
    note: PARIS_CENTRE.has(loc.slug) ? `Since 2020 the ${n} has been part of Paris Centre, together with the 1st to 4th arrondissements; each keeps its own property market.` : null,
    ctaSell: "Request a valuation",
    ctaBuy: `Buy in the ${n}`,
    figures: [
      ["Price per m²", range],
      ["Trend 2026", loc.trend === "hausse" ? "Rising" : "Stable"],
      ["Three bedrooms, 90 m² (970 sq ft)", enShortRange(r5(loc.min * 90), r5(loc.max * 90))],
      ["Postcode", loc.cp],
    ],
    quartiersEyebrow: `Neighbourhoods of the ${n}`,
    quartiersTitle: `${["", "", "Two", "Three", "Four", "Five"][e.quartiers.length]} addresses, ${["", "", "two", "three", "four", "five"][e.quartiers.length]} markets`,
    quartiers: e.quartiers,
    sellEyebrow: `Selling in the ${n}`,
    sell: [
      ["What weighs on the price", e.selling],
      ["The buildings", e.building],
      [null, "Marie compares your home with actual sales in the street to set a fair price, neither inflated nor undersold. Viewings, offers and paperwork can all be handled while you are abroad."],
    ],
    buyEyebrow: `Buying in the ${n}`,
    buy: [
      ["Who buys here", e.buyers],
      ["Getting around", e.transport],
      [null, "Marie helps you choose the street, the floor and the building, visits on your behalf and negotiates for you. The finest homes often sell before they are advertised."],
    ],
    typesTitle: `Prices by type of home in the ${n}`,
    types: TYPES.map((t) => [t.en, `${t.m2} m² (${enNum(Math.round((t.m2 * SQFT) / 5) * 5)} sq ft)`, typeRange(t.m2)]),
    source: "Indicative ranges based on public DVF sales data and Notaires du Grand Paris indicators (first half of 2026), for older apartments in good condition. In France, one bedroom apartments are listed as “2 pièces”, two bedrooms as “3 pièces”. These figures do not replace a personal valuation.",
    compareTitle: `The ${n} and its neighbours`,
    faqTitle: `Selling and buying in the ${n}`,
    ctaTitle: `Selling or buying in the ${n}? Let's talk.`,
    faq: [
      {
        q: `What is an apartment in the ${n} arrondissement worth in 2026?`,
        a: `In 2026, older apartments in good condition generally sell for ${range} per square metre in the ${n}, depending on the street, the floor, the condition and the energy rating. For a one bedroom apartment of 45 m² (485 sq ft), that means roughly ${typeRange(45)}. A personal valuation places your home precisely within this range.`,
      },
      ...e.faq,
      {
        q: `Can I buy or sell in the ${n} without being in Paris?`,
        a: `Yes. ${AGENT_NAME} runs viewings in person or by video, reports after each one and works with your notaire so that the preliminary contract and the deed can be signed by proxy. You speak with her directly, in English or French, at a time that suits your time zone.`,
      },
    ],
  };
}

export function enTitle(loc) {
  const n = ORD(arrNum(loc));
  const c = isPrestige(loc)
    ? [`Luxury property in the Paris ${n}: prices and valuation`, `Luxury property in Paris ${n}: prices and valuation`]
    : [`Paris ${n} arrondissement property: prices and valuation`, `Paris ${n} property: prices and valuation`];
  return c.find((t) => t.length <= 60) || c[c.length - 1];
}

export function enDescription(loc) {
  const n = ORD(arrNum(loc));
  return `Paris ${n} arrondissement property prices in 2026: €${enNum(loc.min)} to €${enNum(loc.max)} per m². Sell or buy with Marie Houlier, Leggett agent, in English or French.`;
}

export { enLabel, enName };
