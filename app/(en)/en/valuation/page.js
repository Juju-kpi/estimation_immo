import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import ValuationPage from "@/components/pages/ValuationPage";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Free property valuation in Paris, call back within 24 hours",
  description: "Describe your Paris property in 3 minutes. Marie Houlier, Leggett agent, studies actual sales in your street and calls you back within 24 hours, in English or French.",
  alternates: alternatesFor("/en/valuation"),
  openGraph: {
    images: [OG_IMAGE],
    title: "Free property valuation in Paris | SellMyHome",
    description: "3 minutes to describe your property, a personal call back within 24 hours. Free, with no commitment.",
    url: `${SITE_URL}/en/valuation`,
    locale: "en_US",
  },
};

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Free property valuation in Paris",
  serviceType: "Property valuation",
  description: "Free valuation of Paris and Île-de-France property by Marie Houlier, Leggett agent, with a personal call back within 24 hours, in English or French.",
  url: `${SITE_URL}/en/valuation`,
  inLanguage: "en",
  provider: { "@id": `${SITE_URL}/#agent` },
  areaServed: [{ "@type": "City", name: "Paris" }, { "@type": "AdministrativeArea", name: "Île-de-France" }],
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", description: "Free valuation with no commitment" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Free valuation", path: "/en/valuation" }], "en")} />
      <JsonLd data={service} />
      <ValuationPage lang="en" />
    </>
  );
}
