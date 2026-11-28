import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import ContactPage from "@/components/pages/ContactPage";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, PHONE_DISPLAY, OG_IMAGE } from "@/lib/site";

export const metadata = {
  title: "Contacter Marie Houlier, réponse sous 24 h",
  description: `Un projet de vente ou d'achat à Paris ou en Île-de-France ? Écrivez ou appelez Marie Houlier au ${PHONE_DISPLAY} : elle vous répond personnellement sous 24 h.`,
  alternates: alternatesFor("/contact"),
  openGraph: {
    images: [OG_IMAGE],
    title: "Contacter Marie Houlier | SellMyHome",
    description: "Une vraie personne vous répond sous 24 h. Paris et Île-de-France.",
    url: `${SITE_URL}/contact`,
    locale: "fr_FR",
  },
};

const contactPage = { "@context": "https://schema.org", "@type": "ContactPage", url: `${SITE_URL}/contact`, inLanguage: "fr-FR", about: { "@id": `${SITE_URL}/#agent` } };

export default function Page() {
  return (
    <>
      <JsonLd data={contactPage} />
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <ContactPage lang="fr" />
    </>
  );
}
