"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import { trackClick } from "@/components/Tracker";
import { PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL, EMAIL, AGENT_NAME } from "@/lib/site";
import { ui } from "@/lib/i18n";
import { isEnglishPath, switchPath } from "@/lib/routes";

export default function Footer() {
  const pathname = usePathname() || "/";
  const lang = isEnglishPath(pathname) ? "en" : "fr";
  const t = ui(lang);
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link href={t.home} aria-label={`SellMyHome, ${t.homeLabel}`}>
            <Image src="/logo_light.png" alt={t.logoAlt} width={140} height={73} />
          </Link>
          <p>{t.footerPitch}</p>
          <div className="site-footer-contact">
            <strong>{AGENT_NAME}</strong>
            <a href={`tel:${PHONE}`} onClick={() => trackClick(`footer_tel_${lang}`)}><Phone size={14} /> {lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} onClick={() => trackClick(`footer_mail_${lang}`)}><Mail size={14} /> {EMAIL}</a>
          </div>
          <Link href={switchPath(pathname)} hrefLang={lang === "en" ? "fr" : "en"} className="site-footer-lang">{t.switchLabel}</Link>
        </div>

        {t.footerCols.map((col) => (
          <nav key={col.title} className="site-footer-col" aria-label={col.title}>
            <h2>{col.title}</h2>
            {col.links.map(([href, label]) => (
              <Link key={href + label} href={href} onClick={() => trackClick(`footer_${href.split("/").pop() || "home"}`)}>{label}</Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="site-footer-bottom">
        <span>
          {t.rights}
          <span className="site-footer-legal">{t.legalLine} · <Link href={t.legalLink[0]}>{t.legalLink[1]}</Link></span>
        </span>
        <span className="site-footer-partner">
          <span>{t.partner}</span>
          <span className="site-footer-leggett"><Image src="/logo_leggett_svg.png" alt="Leggett International Real Estate" width={160} height={21} style={{ height: "auto" }} /></span>
        </span>
      </div>
    </footer>
  );
}
