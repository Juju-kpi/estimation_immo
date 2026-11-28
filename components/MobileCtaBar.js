"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackClick } from "@/components/Tracker";
import { PHONE } from "@/lib/site";
import { ui } from "@/lib/i18n";
import { isEnglishPath } from "@/lib/routes";

// Barre d'action fixe en bas d'écran sur téléphone (masquée sur les pages de formulaire)
const HIDDEN_ON = ["/estimation", "/contact", "/en/valuation", "/en/contact"];

export default function MobileCtaBar() {
  const pathname = usePathname() || "/";
  if (HIDDEN_ON.includes(pathname)) return null;
  const lang = isEnglishPath(pathname) ? "en" : "fr";
  const t = ui(lang);
  return (
    <div className="mobile-cta-bar" role="complementary" aria-label={t.mobileAria}>
      <a href={`tel:${PHONE}`} className="mobile-cta-call" onClick={() => trackClick(`mobilebar_tel_${lang}`)}>
        <Image src="/marie-seine.jpg" alt="" width={30} height={30} className="mobile-cta-face" />
        {t.mobileCall}
      </a>
      <Link href={t.cta[0]} className="mobile-cta-main" onClick={() => trackClick(`mobilebar_cta_${lang}`)}>
        {t.mobileMain}
      </Link>
    </div>
  );
}
