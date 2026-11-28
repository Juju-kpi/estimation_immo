"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, PhoneCall } from "lucide-react";
import { trackClick } from "@/components/Tracker";
import { PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL } from "@/lib/site";
import { ui } from "@/lib/i18n";
import { isEnglishPath, switchPath } from "@/lib/routes";

// En-tête du site : transparent sur la photo des accueils, puis plein dès qu'on fait défiler.
export default function Navbar() {
  const pathname = usePathname() || "/";
  const lang = isEnglishPath(pathname) ? "en" : "fr";
  const t = ui(lang);
  const overlay = pathname === "/" || pathname === "/en";
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(!overlay);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!overlay) { setSolid(true); return; }
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const light = overlay && !solid && !open;
  const other = switchPath(pathname);

  return (
    <header className={`site-header${overlay ? " is-overlay" : ""}${light ? " is-light" : ""}${open ? " is-open" : ""}`}>
      <nav className="site-nav" aria-label={t.mainNav}>
        <Link href={t.home} className="site-logo" aria-label={`SellMyHome, ${t.homeLabel}`}>
          <Image src="/logo_light.png" alt={t.logoAlt} width={122} height={64} loading={overlay ? "eager" : "lazy"} className="logo-on-dark" />
          <Image src="/logo.png" alt={t.logoAlt} width={122} height={64} loading={overlay ? "lazy" : "eager"} className="logo-on-light" />
        </Link>

        <div className="site-links" id="site-menu">
          {t.nav.map(([href, label, track]) => (
            <Link key={href} href={href} className={`site-link${pathname === href ? " is-active" : ""}`} onClick={() => trackClick(track)}>
              {label}
            </Link>
          ))}
          <a href={`tel:${PHONE}`} className="site-menu-phone" onClick={() => trackClick(`menu_tel_${lang}`)}>
            <PhoneCall size={16} /> {t.callMarie} · {lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}
          </a>
        </div>

        <div className="site-actions">
          <Link href={other} hrefLang={lang === "en" ? "fr" : "en"} className="site-lang" aria-label={t.switchAria} onClick={() => trackClick(`lang_${lang === "en" ? "fr" : "en"}`)}>
            <span className="site-lang-current">{lang.toUpperCase()}</span>
            <span aria-hidden="true" className="site-lang-sep">|</span>
            <span>{t.switchShort}</span>
          </Link>
          <a href={`tel:${PHONE}`} className="site-phone" onClick={() => trackClick(`nav_tel_${lang}`)}>{lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}</a>
          <Link href={t.cta[0]} className={`site-cta${pathname === t.cta[0] ? " is-active" : ""}`} onClick={() => trackClick(`nav_cta_${lang}`)}>
            {t.cta[1]}
          </Link>
          <a href={`tel:${PHONE}`} className="site-icon-btn site-icon-tel" aria-label={`${t.callMarie}, ${lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}`} onClick={() => trackClick(`nav_mobile_tel_${lang}`)}>
            <PhoneCall size={19} />
          </a>
          <button
            type="button"
            className="site-icon-btn site-burger"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
