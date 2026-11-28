"use client";
import { useState } from "react";
import Link from "next/link";

const SQFT = 10.7639;

// Tableau des prix par arrondissement, en euros, au m² ou au pied carré
export default function PriceTable({ rows, t }) {
  const [sqft, setSqft] = useState(false);
  const step = sqft ? 5 : 50;
  const f = (n) => `€${Math.round(n / (sqft ? SQFT : 1) / step) * step}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (
    <div>
      <div className="ps-switches pt-switches">
        <div role="group" aria-label={t.unit} className="ps-group">
          <button type="button" aria-pressed={!sqft} onClick={() => setSqft(false)}>m²</button>
          <button type="button" aria-pressed={sqft} onClick={() => setSqft(true)}>sq ft</button>
        </div>
      </div>
      <div className="seo-table-wrapper">
        <table className="seo-table">
          <caption className="pt-caption">{t.caption} {sqft ? "sq ft" : "m²"}</caption>
          <thead><tr>{t.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.href}>
              <th scope="row"><Link href={r.href} className="table-link">{r.label}</Link></th>
              <td className="lp-nowrap">{f(r.min)} {t.to} {f(r.max)}</td>
              <td>{r.trend}</td>
              <td className="pt-note">{r.note}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  );
}
