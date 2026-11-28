import { Cormorant_Garamond, Montserrat } from "next/font/google";

// Polices de la charte « Nuit & corail » : titres en Cormorant Garamond, texte et interface en Montserrat.
// Seuls les styles visibles au premier écran sont préchargés ; l'italique se charge ensuite.
export const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["normal"],
  variable: "--font-display-face",
  display: "swap",
});

export const displayItalic = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500"],
  style: ["italic"],
  variable: "--font-display-italic",
  display: "swap",
  preload: false,
});

export const bodyFont = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body-face",
  display: "swap",
});

export const fontClasses = `${displayFont.variable} ${displayItalic.variable} ${bodyFont.variable}`;
