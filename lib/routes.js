import { SITE_URL } from "@/lib/site";

// Pages équivalentes en français et en anglais. Une paire = mêmes contenus,
// donc balises hreflang réciproques et bascule de langue directe.
const ORD = (n) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);
export const enArrSlug = (n) => `paris-${ORD(n)}-arrondissement`;

export const PAIRS = [
  ["/", "/en"],
  ["/estimation", "/en/valuation"],
  ["/contact", "/en/contact"],
  ["/nous", "/en/marie-houlier"],
  ["/vendre-appartement-paris-depuis-etranger", "/en/sell-paris-apartment-from-abroad"],
  ["/prix-m2-paris", "/en/paris-property-prices"],
  ["/vendre-pied-a-terre-paris", "/en/paris-pied-a-terre"],
  ["/mentions-legales", "/en/legal-notice"],
  ...Array.from({ length: 20 }, (_, i) => [`/estimation-immobiliere/paris-${i + 1}`, `/en/${enArrSlug(i + 1)}`]),
];

// Bascule de langue vers une page proche quand il n'existe pas d'équivalent exact (sans hreflang)
const NEAR = [
  ["/chasseur-paris", "/en/buying-property-in-paris"],
  ["/vendre-a-paris", "/en/sell-paris-apartment-from-abroad"],
  ["/estimation-paris", "/en/paris-property-prices"],
];

const FR_TO_EN = new Map(PAIRS);
const EN_TO_FR = new Map(PAIRS.map(([fr, en]) => [en, fr]));
const NEAR_FR_TO_EN = new Map(NEAR);
const NEAR_EN_TO_FR = new Map(NEAR.map(([fr, en]) => [en, fr]));

export const isEnglishPath = (path = "") => path === "/en" || path.startsWith("/en/");

// Adresse de la même page dans l'autre langue (ou de l'accueil de l'autre langue)
export function switchPath(path = "/") {
  if (isEnglishPath(path)) return EN_TO_FR.get(path) || NEAR_EN_TO_FR.get(path) || "/";
  return FR_TO_EN.get(path) || NEAR_FR_TO_EN.get(path) || "/en";
}

const abs = (p) => (p === "/" ? SITE_URL : `${SITE_URL}${p}`);

// Métadonnées `alternates` d'une page : canonique + hreflang réciproques si la paire existe.
// x-default pointe vers l'anglais, compris par les visiteurs des autres langues.
export function alternatesFor(path) {
  const en = isEnglishPath(path);
  const fr = en ? EN_TO_FR.get(path) : path;
  const eng = en ? path : FR_TO_EN.get(path);
  if (!fr || !eng) return { canonical: abs(path) };
  return {
    canonical: abs(path),
    languages: { "fr-FR": abs(fr), en: abs(eng), "x-default": abs(eng) },
  };
}
