"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneCall, Mail, Check } from "lucide-react";
import { trackClick } from "@/components/Tracker";
import { AGENT_NAME, PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL, EMAIL } from "@/lib/site";
import { ui } from "@/lib/i18n";
import { isEnglishPath } from "@/lib/routes";

// Encart « contact humain » en fin de guide : une vraie personne, joignable directement.
export default function AdvisorBox({ title, text, source = "advisor" }) {
  const pathname = usePathname() || "/";
  const lang = isEnglishPath(pathname) ? "en" : "fr";
  const t = ui(lang);
  const a = t.advisor;
  return (
    <aside className="advisor-box" aria-label={`${t.mobileAria}`}>
      <div className="advisor-photo">
        <Image src="/marie-portrait.jpg" alt={AGENT_NAME} width={112} height={112} quality={75} />
      </div>
      <div className="advisor-body">
        <p className="advisor-eyebrow">{a.eyebrow}</p>
        <p className="advisor-title">{title || a.title}</p>
        <p className="advisor-text">{text || a.text}</p>
        <ul className="advisor-points">
          {a.points.map((p) => <li key={p}><Check size={14} /> {p}</li>)}
        </ul>
        <div className="advisor-actions">
          <Link href={t.cta[0]} className="advisor-btn-main" onClick={() => trackClick(`${source}_cta`)}>{a.main}</Link>
          <a href={`tel:${PHONE}`} className="advisor-btn" onClick={() => trackClick(`${source}_tel`)}>
            <PhoneCall size={15} /> {lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}
          </a>
          <a href={`mailto:${EMAIL}`} className="advisor-btn advisor-btn-light" onClick={() => trackClick(`${source}_mail`)}>
            <Mail size={15} /> {a.mail}
          </a>
        </div>
      </div>
    </aside>
  );
}
