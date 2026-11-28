"use client";
import { useState } from "react";

const SQFT = 10.7639;
const fmt = (v) => Math.round(v).toLocaleString("en-US");

// Fourchette de prix en euros, au m² ou au pied carré (rien n'est enregistré)
export default function PriceSwitch({ min, max, t }) {
  const [sqft, setSqft] = useState(false);
  const k = sqft ? 1 / SQFT : 1;
  return (
    <div className="ps">
      <span className="lp-pricecard-label">{t.label} {sqft ? "sq ft" : "m²"}, {t.period}</span>
      <span className="lp-pricecard-value">€{fmt(min * k)} {t.to} €{fmt(max * k)}</span>
      <span className="lp-pricecard-sub">{t.sub}</span>
      <div className="ps-switches">
        <div role="group" aria-label={t.unit} className="ps-group">
          <button type="button" aria-pressed={!sqft} onClick={() => setSqft(false)}>m²</button>
          <button type="button" aria-pressed={sqft} onClick={() => setSqft(true)}>sq ft</button>
        </div>
      </div>
    </div>
  );
}
