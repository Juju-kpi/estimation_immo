import localFont from "next/font/local";

// Polices de la charte « Nuit & corail » : titres en Cormorant Garamond, texte et interface en Montserrat.
// Les fichiers sont intégrés au site (app/fonts, licence SIL OFL) : le build ne télécharge plus rien
// chez Google Fonts, dont les réponses ont déjà fait échouer des déploiements de production.
// Ce sont les mêmes fichiers (sous-ensemble latin) que ceux que servait next/font/google.
// Seuls les styles visibles au premier écran sont préchargés ; l'italique se charge ensuite.
export const displayFont = localFont({
  src: "../app/fonts/cormorant-garamond-500-latin.woff2",
  weight: "500",
  style: "normal",
  variable: "--font-display-face",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const displayItalic = localFont({
  src: "../app/fonts/cormorant-garamond-500-italic-latin.woff2",
  weight: "500",
  style: "italic",
  variable: "--font-display-italic",
  display: "swap",
  preload: false,
  adjustFontFallback: "Times New Roman",
});

// Fichier variable : couvre les graisses 400, 500 et 600 utilisées par le site
export const bodyFont = localFont({
  src: "../app/fonts/montserrat-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-body-face",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const fontClasses = `${displayFont.variable} ${displayItalic.variable} ${bodyFont.variable}`;
