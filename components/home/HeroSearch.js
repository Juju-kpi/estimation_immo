"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { trackClick } from "@/components/Tracker";

// Module de recherche du haut de l'accueil : onglet « vendre ou estimer » (adresse) ou « acheter »
export default function HeroSearch({ s, lang }) {
  const router = useRouter();
  const [tab, setTab] = useState("sell");
  const [address, setAddress] = useState("");
  const submit = (e) => {
    e.preventDefault();
    trackClick(`hero_estimation_${lang}`);
    if (window.gtag) window.gtag("event", "click_estimation", { event_category: "engagement", event_label: `homepage_hero_${lang}` });
    const a = address.trim();
    router.push(a ? `${s.target}?${s.param}=${encodeURIComponent(a)}` : s.target);
  };
  return (
    <div className="hs">
      <div className="hs-tabs" role="tablist" aria-label={s.aria}>
        <button type="button" role="tab" id="hs-tab-sell" aria-selected={tab === "sell"} aria-controls="hs-panel" className="hs-tab" onClick={() => setTab("sell")}>{s.tabSell}</button>
        <button type="button" role="tab" id="hs-tab-buy" aria-selected={tab === "buy"} aria-controls="hs-panel" className="hs-tab" onClick={() => setTab("buy")}>{s.tabBuy}</button>
      </div>
      <div id="hs-panel" role="tabpanel" aria-labelledby={tab === "sell" ? "hs-tab-sell" : "hs-tab-buy"}>
        {tab === "sell" ? (
          <form className="hs-form" onSubmit={submit} aria-label={s.aria}>
            <label className="hs-field">
              <span className="hs-label">{s.addressLabel}</span>
              <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder={s.addressPlaceholder} autoComplete="street-address" />
            </label>
            <button type="submit" className="hs-submit">{s.submit}</button>
          </form>
        ) : (
          <div className="hs-buy">
            <p>{s.buyText}</p>
            <Link href={s.buyHref} className="hs-submit" onClick={() => trackClick(`hero_buy_${lang}`)}>{s.buyCta}</Link>
          </div>
        )}
      </div>
    </div>
  );
}
