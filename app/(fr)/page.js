import HomePage from "@/components/home/HomePage";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { faqHome } from "./homeData";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import { alternatesFor } from "@/lib/routes";

const TITLE = "Immobilier de prestige à Paris : estimation et vente accompagnée";
const DESC = "Lieux singuliers, adresses rares : Marie Houlier, conseillère Leggett, estime votre bien sur place et vous accompagne pour vendre ou acheter à Paris et dans l'Ouest parisien.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: alternatesFor("/"),
  openGraph: { images: [OG_IMAGE], title: TITLE, description: DESC, url: SITE_URL, locale: "fr_FR" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(faqHome)} />
      <HomePage lang="fr" faq={faqHome} />
    </>
  );
}
