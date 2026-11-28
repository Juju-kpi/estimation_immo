import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Tracker from "@/components/Tracker";
import MobileCtaBar from "@/components/MobileCtaBar";
import Analytics from "@/components/Analytics";
import JsonLd from "@/components/JsonLd";
import { fontClasses } from "@/lib/fonts";
import { siteSchema } from "@/lib/schema";
import { SITE_URL, AGENT_NAME, YEARS_EXPERIENCE } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Luxury property in Paris: valuation, selling and buying | SellMyHome",
    template: "%s | SellMyHome",
  },
  description: `Remarkable Paris addresses with ${AGENT_NAME}, a Leggett estate agent for ${YEARS_EXPERIENCE} years: on-site valuations, guided sales and tailored searches, in English or French.`,
  applicationName: "SellMyHome",
  authors: [{ name: AGENT_NAME, url: `${SITE_URL}/en/marie-houlier` }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
  openGraph: { type: "website", locale: "en_US", alternateLocale: ["fr_FR"], url: `${SITE_URL}/en`, siteName: "SellMyHome" },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/logo_moteur_recherche_48.png", sizes: "48x48", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/logo_moteur_recherche_192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#13213B" };

// Mise en page racine de la version anglaise (toutes les pages sous /en)
export default function EnglishLayout({ children }) {
  return (
    <html lang="en" className={fontClasses}>
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body>
        <JsonLd data={siteSchema("en")} />
        <Tracker />
        <Navbar />
        {children}
        <Footer />
        <MobileCtaBar />
        <Analytics />
      </body>
    </html>
  );
}
