import "./globals.css";
import Link from "next/link";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { SITE_URL } from "@/lib/site";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500"], variable: "--font-display-face", display: "swap" });
const body = Montserrat({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-body-face", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Page introuvable · Page not found | SellMyHome",
  robots: { index: false, follow: true },
};

// Page 404 commune aux versions française et anglaise
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable}`}>
      <body>
        <main className="notfound">
          <p className="notfound-code">404</p>
          <h1>Cette adresse n'existe pas, ou plus.</h1>
          <p>La page demandée a peut-être changé d'adresse.</p>
          <div className="notfound-actions">
            <Link href="/" className="btn-primary">Retour à l'accueil</Link>
            <Link href="/estimation" className="btn-outline">Estimer mon bien</Link>
          </div>
          <p lang="en" className="notfound-en">This page does not exist. <Link href="/en">Go to the English site</Link></p>
        </main>
      </body>
    </html>
  );
}
