import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import AboutPage from "@/components/pages/AboutPage";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, YEARS_EXPERIENCE, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: { absolute: "Marie Houlier, conseillère immobilière de prestige à Paris" },
  description: `Marie Houlier, conseillère affiliée Leggett depuis ${YEARS_EXPERIENCE} ans à Paris, accompagne la vente et l'achat de lieux singuliers, de l'estimation à la signature.`,
  alternates: alternatesFor("/nous"),
  openGraph: {
    images: [OG_IMAGE],
    title: "Marie Houlier, conseillère immobilière Leggett | SellMyHome",
    description: "Une seule interlocutrice de l'estimation à la signature, à Paris et en Île-de-France.",
    url: `${SITE_URL}/nous`,
    type: "profile",
    locale: "fr_FR",
  },
};

const profile = { "@context": "https://schema.org", "@type": "ProfilePage", url: `${SITE_URL}/nous`, inLanguage: "fr-FR", mainEntity: { "@id": `${SITE_URL}/#marie` } };

export default function Page() {
  return (
    <>
      <JsonLd data={profile} />
      <JsonLd data={breadcrumbSchema([{ name: "Marie Houlier", path: "/nous" }])} />
      <AboutPage lang="fr" />
    </>
  );
}
