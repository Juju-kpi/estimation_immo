import { SITE_URL, UPDATED_ISO } from "@/lib/site";
import { ALL_LOCATIONS, PARIS } from "@/lib/locations";
import { PAIRS } from "@/lib/routes";
import { enPath } from "@/lib/content/local";

// Date fixe : ne change qu'à la mise à jour éditoriale (UPDATED_ISO dans lib/site.js),
// pour que Google ne voie pas toutes les pages "modifiées" à chaque déploiement.
const lastModified = new Date(UPDATED_ISO);

// Refonte prestige et version anglaise
const REDESIGN = "2026-11-27";
const NEW = "2026-10-15";
// Mentions légales et cadre Leggett
const LEGAL = "2026-12-21";

// [chemin, fréquence, priorité, date de dernière modification éditoriale (facultative)]
const pages = [
  ["/", "weekly", 1.0, REDESIGN],
  ["/estimation", "monthly", 0.95, REDESIGN],
  ["/estimation-paris", "monthly", 0.95],
  ["/estimation-ile-de-france", "monthly", 0.9],
  ["/vendre-a-paris", "monthly", 0.9, NEW],
  ["/prix-m2-paris", "monthly", 0.9],
  ["/estimation-appartement", "monthly", 0.8],
  ["/chasseur-paris", "monthly", 0.8],
  ["/diagnostic-immobilier-paris", "monthly", 0.8],
  ["/frais-notaire-paris", "monthly", 0.8],
  ["/vendre-appartement-succession-paris", "monthly", 0.8, NEW],
  ["/vendre-appartement-divorce-paris", "monthly", 0.8],
  ["/vendre-appartement-rapidement-paris", "monthly", 0.8],
  ["/vendre-maison-retraite-paris", "monthly", 0.75],
  ["/vendre-avant-achat-paris", "monthly", 0.75],
  ["/vendre-appartement-indivision-paris", "monthly", 0.8, NEW],
  ["/vendre-appartement-loue-paris", "monthly", 0.8, NEW],
  ["/vendre-passoire-thermique-paris", "monthly", 0.8, NEW],
  ["/vendre-appartement-paris-depuis-etranger", "monthly", 0.8, NEW],
  ["/vendre-pied-a-terre-paris", "monthly", 0.8, REDESIGN],
  ["/agence-immobiliere-paris", "monthly", 0.75],
  ["/nous", "monthly", 0.75, REDESIGN],
  ["/contact", "yearly", 0.7, REDESIGN],
  ["/mentions-legales", "yearly", 0.3, LEGAL],
  ...ALL_LOCATIONS.map((l) => [`/estimation-immobiliere/${l.slug}`, "monthly", 0.85, REDESIGN]),
  // Version anglaise
  ["/en", "weekly", 0.9, REDESIGN],
  ["/en/valuation", "monthly", 0.85, REDESIGN],
  ["/en/sell-paris-apartment-from-abroad", "monthly", 0.8, REDESIGN],
  ["/en/buying-property-in-paris", "monthly", 0.8, REDESIGN],
  ["/en/paris-property-prices", "monthly", 0.85, REDESIGN],
  ["/en/paris-pied-a-terre", "monthly", 0.8, REDESIGN],
  ["/en/marie-houlier", "monthly", 0.7, REDESIGN],
  ["/en/contact", "yearly", 0.6, REDESIGN],
  ["/en/legal-notice", "yearly", 0.3, LEGAL],
  ...PARIS.map((l) => [enPath(l), "monthly", 0.8, REDESIGN]),
];

const abs = (p) => (p === "/" ? SITE_URL : `${SITE_URL}${p}`);
const FR_TO_EN = new Map(PAIRS);
const EN_TO_FR = new Map(PAIRS.map(([fr, en]) => [en, fr]));

// Chaque page appariée déclare ses deux versions (hreflang dans le sitemap, en plus des balises <link>)
function alternatesOf(path) {
  const en = path === "/en" || path.startsWith("/en/");
  const fr = en ? EN_TO_FR.get(path) : path;
  const eng = en ? path : FR_TO_EN.get(path);
  if (!fr || !eng) return undefined;
  return { languages: { "fr-FR": abs(fr), en: abs(eng), "x-default": abs(eng) } };
}

export default function sitemap() {
  return pages.map(([path, changeFrequency, priority, updated]) => ({
    url: abs(path),
    lastModified: updated ? new Date(updated) : lastModified,
    changeFrequency,
    priority,
    alternates: alternatesOf(path),
  }));
}
