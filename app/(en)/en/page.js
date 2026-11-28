import HomePage from "@/components/home/HomePage";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { FAQ_HOME_EN } from "@/lib/content/home";
import { SITE_URL, OG_IMAGE } from "@/lib/site";
import { alternatesFor } from "@/lib/routes";

const TITLE = "Luxury property in Paris: valuation, selling and buying";
const DESC = "Remarkable Paris addresses with Marie Houlier, a Leggett estate agent: on-site valuations, discreet sales and tailored searches, in English or French, on your time zone.";

export const metadata = {
  title: { absolute: `${TITLE} | SellMyHome` },
  description: DESC,
  alternates: alternatesFor("/en"),
  openGraph: { images: [OG_IMAGE], title: TITLE, description: DESC, url: `${SITE_URL}/en`, locale: "en_US" },
};

export default function HomeEn() {
  return (
    <>
      <JsonLd data={faqSchema(FAQ_HOME_EN)} />
      <HomePage lang="en" faq={FAQ_HOME_EN} />
    </>
  );
}
