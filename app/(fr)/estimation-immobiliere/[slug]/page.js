import { notFound } from "next/navigation";
import LocalPage from "@/components/local/LocalPage";
import { ALL_LOCATIONS, getLocation } from "@/lib/locations";
import { LOCAL_T, frLocal, enLocal, frTitle, frDescription, frPath, enPath } from "@/lib/content/local";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  const path = frPath(loc);
  return {
    title: { absolute: frTitle(loc) },
    description: frDescription(loc),
    alternates: alternatesFor(path),
    openGraph: {
      images: [OG_IMAGE],
      title: frTitle(loc),
      description: frDescription(loc),
      url: `${SITE_URL}${path}`,
      locale: "fr_FR",
    },
  };
}

const GUIDES = [
  ["/prix-m2-paris", "Prix au m² des 20 arrondissements"],
  ["/vendre-a-paris", "Vendre à Paris : le guide"],
  ["/chasseur-paris", "Acheter avec une chasseuse"],
  ["/vendre-appartement-paris-depuis-etranger", "Vendre depuis l'étranger"],
  ["/frais-notaire-paris", "Frais de notaire"],
];

export default async function Page({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();
  const isParis = loc.kind === "paris";
  const path = frPath(loc);
  const near = loc.near.map(getLocation).filter(Boolean);
  const nearRows = [loc, ...near]
    .map((l) => ({ slug: l.slug, min: l.min, max: l.max, label: l.name, href: l.slug === loc.slug ? null : frPath(l), current: l.slug === loc.slug }))
    .sort((a, b) => b.min + b.max - (a.min + a.max));
  const hub = isParis ? { name: "Prix et quartiers", path: "/prix-m2-paris" } : { name: "Île-de-France", path: "/estimation-ile-de-france" };
  const related = [
    { title: isParis ? "Arrondissements et villes voisins" : "Secteurs voisins", links: near.map((l) => [frPath(l), l.name]) },
    { title: "Guides", links: isParis ? GUIDES : [["/estimation-ile-de-france", "Estimation en Île-de-France"], ...GUIDES.slice(1)] },
    ...(isParis ? [{ title: "English", links: [[enPath(loc), enLocal(loc).h1[0], "en"]] }] : []),
  ];
  return <LocalPage loc={loc} c={frLocal(loc)} t={LOCAL_T.fr} lang="fr" path={path} nearRows={nearRows} hub={hub} related={related} />;
}
