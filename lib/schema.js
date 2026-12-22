import { SITE_URL, AGENT_NAME, PHONE, EMAIL, GOOGLE_MAPS_URL } from "@/lib/site";
import { IDF } from "@/lib/locations";
import { LEGGETT } from "@/lib/legal";

const areaServed = [
  { "@type": "City", name: "Paris" },
  { "@type": "AdministrativeArea", name: "Île-de-France" },
  ...IDF.map((c) => ({ "@type": "City", name: c.name })),
];

// Données structurées communes (organisation, site, agent, personne), dans la langue de la page
export function siteSchema(lang = "fr") {
  const en = lang === "en";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "SellMyHome",
        alternateName: ["Sell My Home", "sellmyhome.fr"],
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
        description: en
          ? "Luxury property in Paris and the Paris region with Marie Houlier, estate agent affiliated with the Leggett network: on-site valuations, guided sales and tailored searches."
          : "Immobilier de prestige à Paris et en Île-de-France avec Marie Houlier, conseillère affiliée au réseau Leggett : estimation sur place, vente accompagnée et recherche sur mesure.",
        telephone: PHONE,
        email: EMAIL,
        address: { "@type": "PostalAddress", addressLocality: "Paris", addressRegion: "Île-de-France", addressCountry: "FR" },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "SellMyHome",
        url: SITE_URL,
        inLanguage: ["fr-FR", "en"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "RealEstateAgent",
        "@id": `${SITE_URL}/#agent`,
        name: `SellMyHome, ${AGENT_NAME}`,
        url: SITE_URL,
        image: `${SITE_URL}/marie-portrait.jpg`,
        logo: `${SITE_URL}/logo.png`,
        telephone: PHONE,
        email: EMAIL,
        priceRange: en ? "Free valuation" : "Estimation gratuite",
        address: { "@type": "PostalAddress", addressLocality: "Paris", addressRegion: "Île-de-France", addressCountry: "FR" },
        geo: { "@type": "GeoCoordinates", latitude: 48.8566, longitude: 2.3522 },
        areaServed,
        employee: { "@id": `${SITE_URL}/#marie` },
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        memberOf: { "@id": `${SITE_URL}/#leggett` },
        hasMap: GOOGLE_MAPS_URL,
        sameAs: [GOOGLE_MAPS_URL],
        knowsLanguage: ["fr", "en"],
        knowsAbout: en
          ? ["Luxury property in Paris", "Property valuation", "Selling a Paris apartment from abroad", "Buying a pied-à-terre in Paris"]
          : ["Immobilier de prestige à Paris", "Estimation immobilière", "Vente d'appartement", "Recherche immobilière"],
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#marie`,
        name: AGENT_NAME,
        jobTitle: en ? "Estate agent, Leggett network" : "Conseillère immobilière, réseau Leggett",
        image: `${SITE_URL}/marie-portrait.jpg`,
        telephone: PHONE,
        email: EMAIL,
        url: `${SITE_URL}${en ? "/en/marie-houlier" : "/nous"}`,
        worksFor: { "@id": `${SITE_URL}/#organization` },
        affiliation: { "@id": `${SITE_URL}/#leggett` },
        memberOf: { "@id": `${SITE_URL}/#leggett` },
        knowsLanguage: ["fr", "en"],
      },
      {
        // Réseau sous la carte professionnelle duquel Marie exerce
        "@type": "RealEstateAgent",
        "@id": `${SITE_URL}/#leggett`,
        name: LEGGETT.name,
        alternateName: LEGGETT.brand,
        url: en ? LEGGETT.urlEn : LEGGETT.urlFr,
        sameAs: [LEGGETT.urlFr, LEGGETT.urlEn],
        taxID: LEGGETT.siren.replace(/\s/g, ""),
        address: { "@type": "PostalAddress", addressLocality: "La Rochebeaucourt-et-Argentine", addressRegion: "Dordogne", addressCountry: "FR" },
        memberOf: { "@type": "Organization", name: "FNAIM", url: "https://www.fnaim.fr" },
      },
    ],
  };
}
