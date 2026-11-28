import { notFound } from "next/navigation";
import LocalPage from "@/components/local/LocalPage";
import { PARIS, getLocation } from "@/lib/locations";
import { LOCAL_T, enLocal, frLocal, enTitle, enDescription, enPath, frPath, locFromEnSlug } from "@/lib/content/local";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PARIS.map((l) => ({ arrondissement: enPath(l).replace("/en/", "") }));
}

export async function generateMetadata({ params }) {
  const { arrondissement } = await params;
  const loc = locFromEnSlug(arrondissement);
  if (!loc) return {};
  const path = enPath(loc);
  return {
    title: { absolute: enTitle(loc) },
    description: enDescription(loc),
    alternates: alternatesFor(path),
    openGraph: {
      images: [OG_IMAGE],
      title: enTitle(loc),
      description: enDescription(loc),
      url: `${SITE_URL}${path}`,
      locale: "en_US",
    },
  };
}

const GUIDES = [
  ["/en/paris-property-prices", "Paris prices by arrondissement"],
  ["/en/sell-paris-apartment-from-abroad", "Selling your Paris apartment from abroad"],
  ["/en/buying-property-in-paris", "Buying property in Paris"],
  ["/en/paris-pied-a-terre", "Owning a Paris pied-à-terre"],
  ["/en/valuation", "Free valuation"],
];

const ORD = (n) => (n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`);
const enShort = (l) => `Paris ${ORD(Number(l.slug.replace("paris-", "")))}`;

export default async function Page({ params }) {
  const { arrondissement } = await params;
  const loc = locFromEnSlug(arrondissement);
  if (!loc) notFound();
  const path = enPath(loc);
  // Les pages anglaises existent pour les 20 arrondissements ; les villes voisines restent en français
  const near = loc.near.map(getLocation).filter(Boolean);
  const nearParis = near.filter((l) => l.kind === "paris");
  const nearRows = [loc, ...nearParis]
    .map((l) => ({ slug: l.slug, min: l.min, max: l.max, label: enShort(l), href: l.slug === loc.slug ? null : enPath(l), current: l.slug === loc.slug }))
    .sort((a, b) => b.min + b.max - (a.min + a.max));
  const towns = near.filter((l) => l.kind !== "paris");
  const related = [
    { title: "Neighbouring arrondissements", links: nearParis.map((l) => [enPath(l), `${enShort(l)} arrondissement`]) },
    { title: "Guides", links: GUIDES },
    { title: "Français", links: [[frPath(loc), frLocal(loc).h1[0], "fr"], ...towns.map((l) => [frPath(l), l.name, "fr"])] },
  ];
  const hub = { name: "Prices and neighbourhoods", path: "/en/paris-property-prices" };
  return <LocalPage loc={loc} c={enLocal(loc)} t={LOCAL_T.en} lang="en" path={path} nearRows={nearRows} hub={hub} related={related} />;
}
