// Accueil (français ou anglais) rendu côté serveur ; seuls le module de recherche
// et le message de confirmation s'exécutent dans le navigateur.
import Image from "next/image";
import Link from "next/link";
import HeroSearch from "@/components/home/HeroSearch";
import HomeToast from "@/components/home/HomeToast";
import { FaqList } from "@/components/SeoBits";
import { HOME } from "@/lib/content/home";
import { PARIS, IDF } from "@/lib/locations";
import { PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL } from "@/lib/site";

const ALL = [...PARIS, ...IDF];
const fmt = (n, lang) => n.toLocaleString(lang === "en" ? "en-US" : "fr-FR").replace(/ /g, " ");

const ICONS = {
  estimate: <path d="M6 18 20 7l14 11v15H6zM16 33V23h8v10" />,
  sell: <><circle cx="13" cy="20" r="7" /><path d="M20 20h16M30 20v6M35 20v4" /></>,
  buy: <><circle cx="17" cy="17" r="10" /><path d="m25 25 9 9" /></>,
  world: <><circle cx="20" cy="20" r="14" /><path d="M6 20h28M20 6c4 4 6 9 6 14s-2 10-6 14c-4-4-6-9-6-14s2-10 6-14z" /></>,
};

export default function HomePage({ lang = "fr", faq }) {
  const h = HOME[lang];
  const range = (slug) => {
    const z = ALL.find((x) => x.slug === slug);
    return z ? `${fmt(z.min, lang)} ${h.quartiers.to} ${fmt(z.max, lang)} ${h.quartiers.perM2}` : "";
  };
  return (
    <main className="home2">
      <HomeToast text={h.toast} />

      <section className="h2-hero">
        <Image src="/fenetre-haussmann.jpg" alt={h.heroAlt} fill priority fetchPriority="high" quality={55} sizes="100vw" className="h2-hero-img" />
        <div className="h2-hero-shade" aria-hidden="true" />
        <div className="h2-hero-content">
          <h1 className="h2-kicker">{h.h1}</h1>
          <p className="h2-display">{h.display[0]} <em>{h.display[1]}</em></p>
          <p className="h2-lead">{h.lead}</p>
        </div>
      </section>

      <div className="h2-search-wrap">
        <HeroSearch s={h.search} lang={lang} />
      </div>

      <section className="h2-statement">
        <span className="h2-rule" aria-hidden="true" />
        <p>{h.statement}</p>
        <span className="h2-signature">{h.signature}</span>
      </section>

      <section className="h2-section h2-situations" aria-labelledby="h2-sit-title">
        <div className="h2-head h2-head-split">
          <div>
            <p className="h2-eyebrow">{h.situations.eyebrow}</p>
            <h2 id="h2-sit-title">{h.situations.title}</h2>
          </div>
          <p className="h2-sub">{h.situations.sub}</p>
        </div>
        <ul className="h2-sit-list">
          {h.situations.items.map(([title, desc, href]) => (
            <li key={href}>
              <Link href={href} className="h2-sit" data-track={`situation_${href.split("/").pop()}`}>
                <span className="h2-sit-text"><span className="h2-sit-title">{title}</span><span className="h2-sit-desc">{desc}</span></span>
                <span className="h2-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="h2-band h2-biens" aria-labelledby="h2-biens-title">
        <div className="h2-section">
          <div className="h2-head">
            <p className="h2-eyebrow">{h.biens.eyebrow}</p>
            <h2 id="h2-biens-title">{h.biens.title}</h2>
          </div>
          <div className="h2-grid-3">
            {h.biens.items.map(([src, alt, title, desc, href]) => (
              <article key={src} className="h2-bien">
                <div className="h2-bien-photo">
                  <Image src={src} alt={alt} fill quality={55} sizes="(max-width: 960px) 92vw, 420px" />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <p className="h2-bien-links">
                  <Link href={href}>{h.biens.sell}</Link>
                  <Link href={h.biens.buyHref}>{h.biens.buy}</Link>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="h2-section h2-services" aria-labelledby="h2-serv-title">
        <div className="h2-head h2-head-center">
          <p className="h2-eyebrow">{h.services.eyebrow}</p>
          <h2 id="h2-serv-title">{h.services.title}</h2>
        </div>
        <div className="h2-grid-4">
          {h.services.items.map(([icon, title, desc, href, cta]) => (
            <div key={title} className="h2-service">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">{ICONS[icon]}</svg>
              <h3>{title}</h3>
              <p>{desc}</p>
              <Link href={href} className="h2-textlink">{cta}</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="h2-band h2-quartiers" aria-labelledby="h2-q-title">
        <div className="h2-section">
          <div className="h2-head h2-head-split">
            <div>
              <p className="h2-eyebrow">{h.quartiers.eyebrow}</p>
              <h2 id="h2-q-title">{h.quartiers.title}</h2>
            </div>
            <p className="h2-sub">{h.quartiers.sub}</p>
          </div>
          <div className="h2-tiles">
            {h.quartiers.tiles.map(([slug, area, name], i) => (
              <Link key={slug} href={h.quartiers.hrefFor(slug)} className={`h2-tile${i === 0 ? " h2-tile-big" : ""}`}>
                <span className="h2-tile-area">{area}</span>
                <span className="h2-tile-name">{name}</span>
                <span className="h2-tile-price">{range(slug)}</span>
              </Link>
            ))}
          </div>
          <p className="h2-more">
            {h.quartiers.more.map(([slug, label]) => <Link key={slug} href={h.quartiers.hrefFor(slug)}>{label}</Link>)}
            <Link href={h.quartiers.all[0]} className="h2-more-all">{h.quartiers.all[1]}</Link>
          </p>
        </div>
      </section>

      <section className="h2-section h2-marie" aria-labelledby="h2-marie-title">
        <div className="h2-marie-photo">
          <Image src="/marie-portrait.jpg" alt={h.marie.alt} fill quality={75} sizes="(max-width: 960px) 92vw, 520px" />
        </div>
        <div className="h2-marie-body">
          <p className="h2-eyebrow">{h.marie.eyebrow}</p>
          <h2 id="h2-marie-title">Marie Houlier</h2>
          <p className="h2-marie-text">{h.marie.text}</p>
          <div className="h2-stats">
            {h.marie.stats.map(([v, l]) => <div key={l}><span>{v}</span><small>{l}</small></div>)}
          </div>
          <div className="h2-actions">
            <Link href={h.marie.cta[0]} className="h2-btn">{h.marie.cta[1]}</Link>
            <Image src="/logo_leggett_svg.png" alt="Leggett International Real Estate" width={180} height={23} style={{ height: "auto" }} />
          </div>
        </div>
      </section>

      <section className="h2-band h2-process" aria-labelledby="h2-proc-title">
        <div className="h2-section">
          <div className="h2-head">
            <p className="h2-eyebrow">{h.process.eyebrow}</p>
            <h2 id="h2-proc-title">{h.process.title}</h2>
          </div>
          <ol className="h2-steps">
            {h.process.steps.map(([title, desc], i) => (
              <li key={title}><span className="h2-step-num">{String(i + 1).padStart(2, "0")}</span><strong>{title}</strong><span>{desc}</span></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="h2-intl" aria-labelledby="h2-intl-title">
        <div className="h2-section h2-intl-inner">
          <div>
            <p className="h2-eyebrow">{h.intl.eyebrow}</p>
            <h2 id="h2-intl-title">{h.intl.title[0]} <em>{h.intl.title[1]}</em></h2>
            <p>{h.intl.text}</p>
          </div>
          <div className="h2-intl-ctas">
            {h.intl.ctas.map(([href, label], i) => (
              <Link key={href} href={href} hrefLang={href === "/" ? "fr" : href.startsWith("/en") && lang === "fr" ? "en" : undefined} className={i === 0 ? "h2-btn h2-btn-light" : "h2-btn h2-btn-ghost"}>{label}</Link>
            ))}
          </div>
        </div>
      </section>

      {faq?.length ? (
        <section className="h2-section h2-faq" aria-labelledby="h2-faq-title">
          <div className="h2-head"><h2 id="h2-faq-title">{h.faqTitle}</h2></div>
          <FaqList faq={faq} />
        </section>
      ) : null}

      <section className="h2-band h2-guides" aria-labelledby="h2-g-title">
        <div className="h2-section">
          <div className="h2-head">
            <p className="h2-eyebrow">{h.guides.eyebrow}</p>
            <h2 id="h2-g-title">{h.guides.title}</h2>
          </div>
          <div className="h2-grid-3">
            {h.guides.items.map(([href, cat, title]) => (
              <Link key={href} href={href} className="h2-guide"><span className="h2-guide-cat">{cat}</span><span className="h2-guide-title">{title}</span></Link>
            ))}
          </div>
          <p className="h2-more">{h.guides.links.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</p>
        </div>
      </section>

      <section className="h2-section h2-contact" aria-labelledby="h2-c-title">
        <div>
          <p className="h2-eyebrow">{h.contact.eyebrow}</p>
          <h2 id="h2-c-title">{h.contact.title}</h2>
          <p className="h2-sub">{h.contact.text}</p>
        </div>
        <div className="h2-contact-side">
          <div className="h2-direct">
            <Image src="/marie-seine.jpg" alt={h.contact.alt} width={88} height={88} className="h2-direct-face" />
            <span><small>{h.contact.direct}</small><a href={`tel:${PHONE}`}>{lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}</a></span>
          </div>
          <div className="h2-actions">
            <Link href={h.contact.ctas[0][0]} className="h2-btn">{h.contact.ctas[0][1]}</Link>
            <Link href={h.contact.ctas[1][0]} className="h2-btn h2-btn-outline">{h.contact.ctas[1][1]}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
