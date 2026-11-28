// Page « immobilier de prestige » d'un arrondissement ou d'une ville, en français ou en anglais.
import Image from "next/image";
import Link from "next/link";
import JsonLd, { faqSchema, breadcrumbSchema } from "@/components/JsonLd";
import { Breadcrumb, FaqList } from "@/components/SeoBits";
import PriceSwitch from "@/components/local/PriceSwitch";
import { SITE_URL, AGENT_NAME, PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL } from "@/lib/site";

const PHOTOS = [
  ["/porte-fer-forge.jpg", { fr: "Porte d'entrée d'immeuble en fer forgé", en: "Wrought iron entrance door of a Paris building" }],
  ["/salon-parquet.jpg", { fr: "Séjour haussmannien, parquet en point de Hongrie", en: "Haussmann living room with herringbone parquet" }],
  ["/piece-moulures.jpg", { fr: "Pièce de réception lumineuse et moulures", en: "Bright reception room with mouldings" }],
  ["/fenetre-haussmann.jpg", { fr: "Fenêtre ouverte sur des façades haussmanniennes", en: "Open window onto Haussmann facades" }],
  ["/salon-porte.jpg", { fr: "Salon parisien ouvrant sur un balcon", en: "Paris living room opening onto a balcony" }],
];
const photoFor = (slug) => PHOTOS[[...slug].reduce((a, ch) => a + ch.charCodeAt(0), 0) % PHOTOS.length];

const fmt = (n, lang) => (lang === "en" ? n.toLocaleString("en-US") : n.toLocaleString("fr-FR").replace(/[   ]/g, " "));

// Barres de comparaison : fourchettes de prix sur une échelle commune
function Compare({ rows, t, lang }) {
  const lo = Math.floor(Math.min(...rows.map((r) => r.min)) / 1000) * 1000 - 1000;
  const hi = Math.ceil(Math.max(...rows.map((r) => r.max)) / 1000) * 1000 + 500;
  const pct = (v) => ((v - lo) / (hi - lo)) * 100;
  const eur = (n) => (lang === "en" ? `€${fmt(n, lang)}` : `${fmt(n, lang)} €`);
  return (
    <div className="lp-compare">
      {rows.map((r) => (
        <div key={r.slug} className={`lp-bar${r.current ? " is-current" : ""}`}>
          {r.href ? <Link href={r.href} className="lp-bar-name">{r.label}</Link> : <strong className="lp-bar-name">{r.label}</strong>}
          <span className="lp-bar-track" aria-hidden="true"><span style={{ left: `${pct(r.min)}%`, width: `${pct(r.max) - pct(r.min)}%` }} /></span>
          <span className="lp-bar-value">{eur(r.min)} {t.to} {eur(r.max)}</span>
        </div>
      ))}
    </div>
  );
}

function Paras({ items }) {
  return items.map(([label, text], i) => (
    <p key={i}>{label ? <strong>{label}. </strong> : null}{text}</p>
  ));
}

export default function LocalPage({ loc, c, t, lang = "fr", path, nearRows, hub, related }) {
  const [src, alts] = photoFor(loc.slug);
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.h1.join(" : "),
    serviceType: lang === "en" ? "Property valuation, sale and purchase" : "Estimation, vente et achat immobilier",
    url: `${SITE_URL}${path}`,
    inLanguage: lang === "en" ? "en" : "fr-FR",
    provider: { "@id": `${SITE_URL}/#agent` },
    areaServed: {
      "@type": loc.kind === "paris" ? "AdministrativeArea" : "City",
      name: loc.kind === "paris" ? loc.full : loc.name,
      address: { "@type": "PostalAddress", postalCode: loc.cp, addressRegion: "Île-de-France", addressCountry: "FR" },
    },
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", description: t.freeValuation },
  };
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: hub.name, path: hub.path }, { name: c.crumb, path }], lang)} />
      <JsonLd data={faqSchema(c.faq)} />
      <JsonLd data={service} />
      <main className="lp">
        <section className="lp-hero">
          <div className="lp-hero-text">
            <Breadcrumb items={[hub, { name: c.crumb }]} lang={lang} />
            <p className="lp-eyebrow">{c.eyebrow}</p>
            <h1><span className="lp-h1-main">{c.h1[0]}</span><span className="lp-h1-sub">{c.h1[1]}</span></h1>
            <p className="lp-intro">{c.intro}</p>
            {c.note ? <p className="lp-note">{c.note}</p> : null}
            <div className="lp-actions">
              <Link href={t.valuationHref} className="h2-btn" data-track={`loc_${loc.slug}_${lang}_sell`}>{c.ctaSell}</Link>
              <Link href={t.buyHref} className="h2-btn h2-btn-outline" data-track={`loc_${loc.slug}_${lang}_buy`}>{c.ctaBuy}</Link>
            </div>
          </div>
          <div className="lp-hero-media">
            <div className="lp-photo"><Image src={src} alt={alts[lang]} fill loading="eager" quality={55} sizes="(max-width: 960px) 100vw, 46vw" /></div>
            <div className="lp-pricecard">
              {lang === "en" ? <PriceSwitch min={loc.min} max={loc.max} t={t.switch} /> : (
                <>
                  <span className="lp-pricecard-label">{t.priceLabel}</span>
                  <span className="lp-pricecard-value">{c.range}</span>
                  <span className="lp-pricecard-sub">{t.priceSub} · {c.trend}</span>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="lp-figures" aria-label={t.figuresAria}>
          <dl>
            {c.figures.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>

        <section className="lp-section" aria-labelledby="lp-q">
          <p className="h2-eyebrow">{c.quartiersEyebrow}</p>
          <h2 id="lp-q">{c.quartiersTitle}</h2>
          <div className="lp-quartiers">
            {c.quartiers.map(([name, note]) => (
              <div key={name} className="lp-quartier"><h3>{name}</h3><p>{note}</p></div>
            ))}
          </div>
        </section>

        <section className="lp-band">
          <div className="lp-section lp-two">
            <div className="lp-col">
              <p className="h2-eyebrow">{c.sellEyebrow}</p>
              <h2>{t.sellTitle}</h2>
              <Paras items={c.sell} />
              <Link href={t.valuationHref} className="h2-btn">{t.sellCta}</Link>
            </div>
            <div className="lp-col">
              <p className="h2-eyebrow">{c.buyEyebrow}</p>
              <h2>{t.buyTitle}</h2>
              <Paras items={c.buy} />
              <Link href={t.buyHref} className="h2-btn h2-btn-outline">{t.buyCta}</Link>
            </div>
          </div>
        </section>

        <section className="lp-section" aria-labelledby="lp-types">
          <p className="h2-eyebrow">{t.typesEyebrow}</p>
          <h2 id="lp-types">{c.typesTitle}</h2>
          <div className="seo-table-wrapper">
            <table className="seo-table lp-table">
              <thead><tr>{t.typesHead.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
              <tbody>{c.types.map(([label, m2, r]) => <tr key={label}><th scope="row">{label}</th><td>{m2}</td><td className="lp-nowrap">{r}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="lp-source">{c.source}</p>
        </section>

        {nearRows.length > 1 ? (
          <section className="lp-band" aria-labelledby="lp-cmp">
            <div className="lp-section">
              <p className="h2-eyebrow">{t.compareEyebrow}</p>
              <h2 id="lp-cmp">{c.compareTitle}</h2>
              <p className="lp-source">{t.compareSub}</p>
              <Compare rows={nearRows} t={t} lang={lang} />
            </div>
          </section>
        ) : null}

        {t.good ? (
          <section className="lp-section" aria-labelledby="lp-good">
            <p className="h2-eyebrow">{t.goodEyebrow}</p>
            <h2 id="lp-good">{t.goodTitle}</h2>
            <dl className="lp-good">
              {t.good.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
            </dl>
          </section>
        ) : null}

        <section className={`lp-section${t.good ? " lp-steps-band" : ""}`} aria-labelledby="lp-steps">
          <p className="h2-eyebrow">{t.stepsEyebrow}</p>
          <h2 id="lp-steps">{t.stepsTitle}</h2>
          <ol className="h2-steps">
            {t.steps.map(([title, desc], i) => (
              <li key={title}><span className="h2-step-num">{String(i + 1).padStart(2, "0")}</span><strong>{title}</strong><span>{desc}</span></li>
            ))}
          </ol>
        </section>

        <section className="lp-band" aria-labelledby="lp-faq">
          <div className="lp-section lp-faq">
            <div>
              <p className="h2-eyebrow">{t.faqEyebrow}</p>
              <h2 id="lp-faq">{c.faqTitle}</h2>
            </div>
            <FaqList faq={c.faq} />
          </div>
        </section>

        <section className="lp-cta" aria-labelledby="lp-cta">
          <div className="lp-section lp-cta-inner">
            <Image src="/marie-portrait.jpg" alt={AGENT_NAME} width={120} height={120} className="lp-cta-face" />
            <div className="lp-cta-text">
              <h2 id="lp-cta">{c.ctaTitle}</h2>
              <p>{t.ctaText}</p>
            </div>
            <div className="lp-cta-actions">
              <Link href={t.contactHref} className="h2-btn h2-btn-light">{t.ctaButton}</Link>
              <a href={`tel:${PHONE}`} className="lp-cta-phone">{lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}</a>
            </div>
          </div>
        </section>

        <nav className="lp-section lp-related" aria-label={t.relatedAria}>
          {related.map((group) => (
            <div key={group.title} className="lp-related-group">
              <p className="lp-related-title">{group.title}</p>
              <ul>{group.links.map(([href, label, hl]) => <li key={href}><Link href={href} hrefLang={hl}>{label}</Link></li>)}</ul>
            </div>
          ))}
        </nav>
      </main>
    </>
  );
}
