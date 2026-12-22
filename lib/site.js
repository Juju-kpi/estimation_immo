// Constantes partagées du site — à modifier ici une seule fois.
export const SITE_URL = "https://sellmyhome.fr";
export const SITE_NAME = "SellMyHome";

export const AGENT_NAME = "Marie Houlier";
export const PHONE = "+33752049878";
export const PHONE_DISPLAY = "07 52 04 98 78";
export const PHONE_DISPLAY_INTL = "+33 7 52 04 98 78";
export const EMAIL = "contact@sellmyhome.fr";

// Lien « Laisser un avis » de la fiche Google de Marie
export const GOOGLE_REVIEW_URL = "https://g.page/r/CbTdj-s3PL3cEBM/review";
// Fiche Google de Marie sur Maps (vérifiée), pour relier le site et la fiche dans les données structurées
export const GOOGLE_MAPS_URL = "https://maps.google.com/?cid=15905935669815401908";

// Ancienneté affichée partout sur le site (stats, bio, métadonnées)
export const YEARS_EXPERIENCE = 15;

// Date de dernière mise à jour éditoriale (affichée sur les guides + sitemap)
export const UPDATED_LABEL = "septembre 2026";
export const UPDATED_ISO = "2026-09-24";

export const url = (path = "") => `${SITE_URL}${path}`;

// Image de partage générée par app/opengraph-image.js. À répéter dans chaque
// `openGraph` de page : un openGraph enfant remplace entièrement celui du parent.
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "SellMyHome, estimation immobilière gratuite à Paris et en Île-de-France avec Marie Houlier",
};
