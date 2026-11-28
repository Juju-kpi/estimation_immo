"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { trackClick } from "@/components/Tracker";

const EMPTY = { address: "", type: "", surface: "", floor: "", project: "", situation: "", name: "", email: "", phone: "", callConsent: false };

// Formulaire d'estimation (français ou anglais) : libellés visibles, menus natifs, erreurs annoncées
export default function ValuationForm({ t }) {
  const router = useRouter();
  const [data, setData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const debounce = useRef(null);
  const boxRef = useRef(null);

  // Adresse saisie sur l'accueil (?adresse= ou ?address=)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const a = q.get("adresse") || q.get("address");
    if (a) setData((d) => ({ ...d, address: a.slice(0, 300) }));
  }, []);

  useEffect(() => {
    const close = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setSuggestions([]); };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const onAddress = (e) => {
    const v = e.target.value;
    setData((d) => ({ ...d, address: v }));
    clearTimeout(debounce.current);
    debounce.current = setTimeout(async () => {
      if (v.trim().length < 3) return setSuggestions([]);
      try {
        const res = await fetch(`/api/adress?q=${encodeURIComponent(v)}`);
        const json = await res.json();
        setSuggestions(Array.isArray(json) ? json.slice(0, 4) : []);
      } catch { setSuggestions([]); }
    }, 300);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    const err = {};
    if (!data.address.trim()) err.address = t.errAddress;
    if (!data.name.trim()) err.name = t.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) err.email = t.errEmail;
    if (data.phone.replace(/\D/g, "").length < 8) err.phone = t.errPhone;
    setErrors(err);
    setSubmitError("");
    if (Object.keys(err).length) {
      document.getElementById(`vf-${Object.keys(err)[0]}`)?.focus();
      return;
    }
    trackClick(`formulaire_envoye_${t.lang}`);
    setSubmitting(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang: t.lang }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        if (window.gtag) window.gtag("event", "generate_lead", { form: "estimation", language: t.lang, property_type: data.type || "non précisé" });
        try { localStorage.setItem("showSuccessToast", "true"); } catch {}
        router.push(t.success);
        return;
      }
      setSubmitError(res.status < 500 && json.error ? json.error : t.fallback);
    } catch {
      setSubmitError(t.fallback);
    }
    setSubmitting(false);
  };

  const field = (k, label, props = {}, help) => (
    <div className={`vf-field${errors[k] ? " has-error" : ""}`}>
      <label htmlFor={`vf-${k}`}>{label}</label>
      <input id={`vf-${k}`} value={data[k]} onChange={set(k)} aria-invalid={errors[k] ? true : undefined} aria-describedby={errors[k] ? `vf-${k}-err` : help ? `vf-${k}-help` : undefined} {...props} />
      {help && !errors[k] ? <p id={`vf-${k}-help`} className="vf-help">{help}</p> : null}
      {errors[k] ? <p id={`vf-${k}-err`} className="vf-error">{errors[k]}</p> : null}
    </div>
  );

  const select = (k, label, options, extra) => (
    <div className="vf-field">
      <label htmlFor={`vf-${k}`}>{label}{extra ? <span className="vf-optional"> ({extra})</span> : null}</label>
      <select id={`vf-${k}`} value={data[k]} onChange={set(k)}>
        <option value="">{t.choose}</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  );

  return (
    <form className="vf" onSubmit={submit} noValidate aria-label={t.aria}>
      <fieldset>
        <legend>{t.legendBien}</legend>
        <div className={`vf-field vf-address${errors.address ? " has-error" : ""}`} ref={boxRef}>
          <label htmlFor="vf-address">{t.address}</label>
          <input id="vf-address" value={data.address} onChange={onAddress} placeholder={t.addressPh} autoComplete="street-address" aria-invalid={errors.address ? true : undefined} aria-describedby={errors.address ? "vf-address-err" : undefined} aria-autocomplete="list" aria-controls="vf-sugg" />
          {suggestions.length ? (
            <ul id="vf-sugg" className="vf-sugg" aria-label={t.suggestions}>
              {suggestions.map((s) => (
                <li key={s.place_id}><button type="button" onClick={() => { setData((d) => ({ ...d, address: s.display_name })); setSuggestions([]); }}>{s.display_name}</button></li>
              ))}
            </ul>
          ) : null}
          {errors.address ? <p id="vf-address-err" className="vf-error">{errors.address}</p> : null}
        </div>
        <div className="vf-row">
          {select("type", t.type, t.types)}
          {field("surface", t.surface, { type: "number", inputMode: "numeric", min: 1 })}
          {data.type === "Appartement" ? field("floor", t.floor, { type: "number", inputMode: "numeric" }) : null}
        </div>
        <div className="vf-row">
          {select("project", t.project, t.projects)}
          {select("situation", t.situation, t.situations, t.optional)}
        </div>
        <p className="vf-help">{t.situationHelp}</p>
      </fieldset>

      <fieldset>
        <legend>{t.legendYou}</legend>
        {field("name", t.name, { autoComplete: "name" })}
        <div className="vf-row">
          {field("email", t.email, { type: "email", inputMode: "email", autoComplete: "email" })}
          {field("phone", t.phone, { type: "tel", inputMode: "tel", autoComplete: "tel" }, t.phoneHelp)}
        </div>
      </fieldset>

      <label className="vf-check">
        <input type="checkbox" checked={data.callConsent} onChange={set("callConsent")} />
        <span>{t.consent}</span>
      </label>

      {Object.keys(errors).length ? <p className="vf-error" role="alert">{t.errSummary}</p> : null}
      <button type="submit" className="h2-btn vf-submit" disabled={submitting} aria-busy={submitting}>{submitting ? t.sending : t.submit}</button>
      {submitError ? <p role="alert" className="vf-submit-error">{submitError}</p> : null}
      <p className="vf-privacy">{t.privacy}</p>
    </form>
  );
}
