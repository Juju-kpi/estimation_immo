"use client";
import { useState } from "react";
import { trackClick } from "@/components/Tracker";

const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };

// Formulaire de contact (français ou anglais), envoyé à /api/contact
export default function ContactForm({ t }) {
  const [data, setData] = useState(EMPTY);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setStatus(null);
    setError("");
    setSending(true);
    trackClick(`message_envoye_${t.lang}`);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang: t.lang }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setStatus("success");
        if (window.gtag) window.gtag("event", "generate_lead", { form: "contact", language: t.lang });
        setData(EMPTY);
      } else {
        setStatus("error");
        setError(res.status < 500 && json.error ? json.error : t.error);
      }
    } catch {
      setStatus("error");
      setError(t.error);
    }
    setSending(false);
  };

  return (
    <form className="vf" onSubmit={submit} aria-label={t.aria}>
      <div className="vf-row">
        <div className="vf-field"><label htmlFor="cf-name">{t.name}</label><input id="cf-name" value={data.name} onChange={set("name")} autoComplete="name" required minLength={2} /></div>
        <div className="vf-field"><label htmlFor="cf-email">{t.email}</label><input id="cf-email" type="email" value={data.email} onChange={set("email")} autoComplete="email" required /></div>
      </div>
      <div className="vf-row">
        <div className="vf-field">
          <label htmlFor="cf-phone">{t.phone}<span className="vf-optional"> ({t.optional})</span></label>
          <input id="cf-phone" type="tel" value={data.phone} onChange={set("phone")} autoComplete="tel" aria-describedby="cf-phone-help" />
          <p id="cf-phone-help" className="vf-help">{t.phoneHelp}</p>
        </div>
        <div className="vf-field">
          <label htmlFor="cf-subject">{t.subject}</label>
          <select id="cf-subject" value={data.subject} onChange={set("subject")}>
            <option value="">{t.choose}</option>
            {t.subjects.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>
      <div className="vf-field">
        <label htmlFor="cf-message">{t.message}</label>
        <textarea id="cf-message" value={data.message} onChange={set("message")} rows={6} required minLength={5} placeholder={t.messagePh} />
      </div>
      <button type="submit" className="h2-btn vf-submit" disabled={sending} aria-busy={sending}>{sending ? t.sending : t.submit}</button>
      <div aria-live="polite">
        {status === "success" ? <p className="vf-success">{t.success}</p> : null}
        {status === "error" ? <p className="vf-submit-error">{error}</p> : null}
      </div>
      <p className="vf-privacy">{t.privacy}</p>
    </form>
  );
}
