// Page d'estimation (français ou anglais) : formulaire, Marie à côté, explications dessous.
import Image from "next/image";
import Link from "next/link";
import ValuationForm from "@/components/forms/ValuationForm";
import { Breadcrumb } from "@/components/SeoBits";
import { VALUATION } from "@/lib/content/valuation";
import { AGENT_NAME, PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL } from "@/lib/site";

export default function ValuationPage({ lang = "fr" }) {
  const v = VALUATION[lang];
  return (
    <main className="vp">
      <section className="vp-wrap">
        <div className="vp-main">
          <Breadcrumb items={[{ name: v.h1 }]} lang={lang} />
          <p className="lp-eyebrow">{v.eyebrow}</p>
          <h1>{v.h1}</h1>
          <p className="vp-lead">{v.lead}</p>
          <ValuationForm t={v.form} />
        </div>
        <aside className="vp-aside" aria-label={v.aside.title}>
          <div className="vp-agent">
            <Image src="/marie-portrait.jpg" alt={AGENT_NAME} width={84} height={84} className="vp-agent-face" />
            <div>
              <p className="vp-agent-name">{AGENT_NAME}</p>
              <p className="vp-agent-role">{v.aside.role}</p>
            </div>
          </div>
          <p className="vp-aside-title">{v.aside.title}</p>
          <ol className="vp-steps">
            {v.aside.steps.map(([title, text], i) => (
              <li key={title}><span className="vp-step-num">{String(i + 1).padStart(2, "0")}</span><span><strong>{title}</strong><span>{text}</span></span></li>
            ))}
          </ol>
          <ul className="vp-points">{v.aside.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <p className="vp-call">{v.aside.call}<a href={`tel:${PHONE}`} data-track={`valuation_aside_tel_${lang}`}>{lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}</a></p>
        </aside>
      </section>
      <section className="lp-band">
        <div className="lp-section vp-explain">
          {v.sections.map(([title, text]) => (
            <div key={title}><h2>{title}</h2><p>{text}</p></div>
          ))}
          <p className="vp-links">{v.links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</p>
        </div>
      </section>
    </main>
  );
}
