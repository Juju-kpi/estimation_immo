import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import ValuationPage from "@/components/pages/ValuationPage";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Estimation immobilière gratuite à Paris, rappel sous 24 h",
  description: "Décrivez votre bien en 3 minutes : Marie Houlier, conseillère Leggett, étudie les ventes réelles de votre rue et vous rappelle sous 24 h. Gratuit et confidentiel.",
  alternates: alternatesFor("/estimation"),
  openGraph: {
    images: [OG_IMAGE],
    title: "Estimation immobilière gratuite à Paris | SellMyHome",
    description: "3 minutes pour décrire votre bien, un rappel personnel sous 24 h. Gratuit et sans engagement.",
    url: `${SITE_URL}/estimation`,
    locale: "fr_FR",
  },
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Estimation immobilière gratuite",
  serviceType: "Estimation immobilière",
  description: "Estimation immobilière gratuite réalisée par Marie Houlier, conseillère Leggett, avec rappel personnel sous 24 h. Paris et Île-de-France.",
  url: `${SITE_URL}/estimation`,
  inLanguage: "fr-FR",
  provider: { "@id": `${SITE_URL}/#agent` },
  areaServed: [{ "@type": "City", name: "Paris" }, { "@type": "AdministrativeArea", name: "Île-de-France" }],
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", description: "Estimation gratuite et sans engagement" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Estimation immobilière gratuite", path: "/estimation" }])} />
      <JsonLd data={service} />
      <ValuationPage lang="fr" />
    </>
  );
}
