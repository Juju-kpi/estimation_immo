import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import AboutPage from "@/components/pages/AboutPage";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, YEARS_EXPERIENCE, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Marie Houlier, Paris luxury property agent",
  description: `Marie Houlier, Leggett affiliated agent with ${YEARS_EXPERIENCE} years in Paris, helps you sell and buy distinctive homes, from the valuation to the signing, in English or French.`,
  alternates: alternatesFor("/en/marie-houlier"),
  openGraph: {
    images: [OG_IMAGE],
    title: "Marie Houlier, Paris property agent | SellMyHome",
    description: "One person from the valuation to the signing, in Paris and its suburbs.",
    url: `${SITE_URL}/en/marie-houlier`,
    type: "profile",
    locale: "en_US",
  },
};

const profile = { "@context": "https://schema.org", "@type": "ProfilePage", url: `${SITE_URL}/en/marie-houlier`, inLanguage: "en", mainEntity: { "@id": `${SITE_URL}/#marie` } };

export default function Page() {
  return (
    <>
      <JsonLd data={profile} />
      <JsonLd data={breadcrumbSchema([{ name: "Marie Houlier", path: "/en/marie-houlier" }], "en")} />
      <AboutPage lang="en" />
    </>
  );
}
