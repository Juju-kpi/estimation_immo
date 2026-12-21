import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import LegalPage from "@/components/pages/LegalPage";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

const PATH = "/mentions-legales";
const DESC = "Mentions légales de sellmyhome.fr : Marie Houlier, agent commercial du réseau Leggett Immobilier, carte professionnelle, garantie financière, médiateur et données personnelles.";

export const metadata = {
  title: "Mentions légales",
  description: DESC,
  alternates: alternatesFor(PATH),
  openGraph: { images: [OG_IMAGE], title: "Mentions légales | SellMyHome", description: DESC, url: `${SITE_URL}${PATH}`, locale: "fr_FR" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Mentions légales", path: PATH }])} />
      <LegalPage lang="fr" />
    </>
  );
}
