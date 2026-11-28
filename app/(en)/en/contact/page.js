import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import ContactPage from "@/components/pages/ContactPage";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, PHONE_DISPLAY_INTL, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Contact Marie Houlier, Paris property agent",
  description: `Selling or buying in Paris? Write to or call Marie Houlier on ${PHONE_DISPLAY_INTL}. She replies herself within 24 hours, in English or French.`,
  alternates: alternatesFor("/en/contact"),
  openGraph: {
    images: [OG_IMAGE],
    title: "Contact Marie Houlier | SellMyHome",
    description: "A real person replies within 24 hours, in English or French.",
    url: `${SITE_URL}/en/contact`,
    locale: "en_US",
  },
};

const contactPage = { "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE_URL}/en/contact`, inLanguage: "en", about: { "@id": `${SITE_URL}/#agent` } };

export default function Page() {
  return (
    <>
      <JsonLd data={contactPage} />
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/en/contact" }], "en")} />
      <ContactPage lang="en" />
    </>
  );
}
