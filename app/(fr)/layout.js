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
    default: "Immobilier de prestige à Paris : estimation et vente | SellMyHome",
    template: "%s | SellMyHome",
  },
  description: `Lieux singuliers, adresses rares : ${AGENT_NAME}, conseillère Leggett depuis ${YEARS_EXPERIENCE} ans, estime votre bien sur place et vous accompagne pour vendre ou acheter à Paris et en Île-de-France.`,
  applicationName: "SellMyHome",
  authors: [{ name: AGENT_NAME, url: `${SITE_URL}/nous` }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
  openGraph: { type: "website", locale: "fr_FR", alternateLocale: ["en_US"], url: SITE_URL, siteName: "SellMyHome" },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/logo_moteur_recherche_48.png", sizes: "48x48", type: "image/png" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/logo_moteur_recherche_192.png", sizes: "192x192", type: "image/png" }],
  },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#13213B" };

// Mise en page racine de la version française (le dossier (fr) ne change pas les adresses)
export default function FrenchLayout({ children }) {
  return (
    <html lang="fr" className={fontClasses}>
      <head>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body>
        <JsonLd data={siteSchema("fr")} />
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
