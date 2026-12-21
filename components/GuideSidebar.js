"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneCall, Mail, Check } from "lucide-react";
import { trackClick } from "@/components/Tracker";
import { AGENT_NAME, PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL, EMAIL } from "@/lib/site";
import { ui } from "@/lib/i18n";
import { isEnglishPath } from "@/lib/routes";

// Colonne latérale collante des guides (ordinateur uniquement)
export default function GuideSidebar() {
  const pathname = usePathname() || "/";
  const lang = isEnglishPath(pathname) ? "en" : "fr";
  const t = ui(lang);
  const s = t.sidebar;
  const src = `aside${pathname.replace(/\//g, "_")}`;
  // Guides « vendre » (FR) : liste des situations de vente plutôt que les guides généraux
  const situations = Boolean(s.situations) && pathname.startsWith("/vendre-");
  return (
    <aside className="guide-aside" aria-label={t.mobileAria}>
      <div className="aside-card aside-contact">
        <div className="aside-agent">
          <Image src="/marie-portrait.jpg" alt={AGENT_NAME} width={64} height={64} quality={75} />
          <div>
            <p className="aside-name">{AGENT_NAME}</p>
            <p className="aside-role">{s.role}</p>
          </div>
        </div>
        <p className="aside-title">{s.title}</p>
        <p className="aside-text">{s.text}</p>
        <Link href={t.cta[0]} className="aside-btn-main" onClick={() => trackClick(`${src}_cta`)}>{s.main}</Link>
        <a href={`tel:${PHONE}`} className="aside-btn" onClick={() => trackClick(`${src}_tel`)}>
          <PhoneCall size={15} /> {lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}
        </a>
        <a href={`mailto:${EMAIL}`} className="aside-link" onClick={() => trackClick(`${src}_mail`)}>
          <Mail size={14} /> {EMAIL}
        </a>
        <ul className="aside-points">
          {s.points.map((p) => <li key={p}><Check size={14} /> {p}</li>)}
        </ul>
      </div>

      {situations ? (
        <nav className="aside-card aside-guides" aria-label={s.situationsTitle}>
          <p className="aside-heading">{s.situationsTitle}</p>
          {s.situations.filter(([href]) => href !== pathname).map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
      ) : (
        <nav className="aside-card aside-guides" aria-label={s.guidesTitle}>
          <p className="aside-heading">{s.guidesTitle}</p>
          {s.guides.filter(([href]) => href !== pathname).slice(0, 5).map(([href, label]) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
      )}

      <div className="aside-card aside-partner">
        <p className="aside-heading">{t.partner}</p>
        <Image src="/logo_leggett_svg.png" alt="Leggett International Real Estate" width={240} height={31} style={{ height: "auto", width: "100%" }} />
        <p className="aside-text">{s.partnerText}</p>
      </div>
    </aside>
  );
}
