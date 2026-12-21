import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import LegalPage from "@/components/pages/LegalPage";
import { alternatesFor } from "@/lib/routes";
import { SITE_URL, OG_IMAGE } from "@/lib/site";

const PATH = "/en/legal-notice";
const DESC = "Legal notice for sellmyhome.fr: Marie Houlier, independent agent with Leggett Immobilier, professional licence, financial guarantee, mediator and personal data.";

export const metadata = {
  title: "Legal notice",
  description: DESC,
  alternates: alternatesFor(PATH),
  openGraph: { images: [OG_IMAGE], title: "Legal notice | SellMyHome", description: DESC, url: `${SITE_URL}${PATH}`, locale: "en_US" },
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Legal notice", path: PATH }], "en")} />
      <LegalPage lang="en" />
    </>
  );
}
