// Page de contact (français ou anglais)
import Image from "next/image";
import ContactForm from "@/components/forms/ContactForm";
import { Breadcrumb } from "@/components/SeoBits";
import { AGENT_NAME, PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL, EMAIL, GOOGLE_REVIEW_URL } from "@/lib/site";

const SUBJECTS = [
  ["Vendre", "Vendre un bien", "Selling a property"],
  ["Acheter", "Acheter un bien", "Buying a property"],
  ["Estimer", "Faire estimer un bien", "A valuation"],
  ["Pied-à-terre", "Un pied-à-terre à Paris", "A Paris pied-à-terre"],
  ["Autre", "Autre question", "Something else"],
];

const C = {
  fr: {
    eyebrow: "Contact",
    h1: "Parlons de votre projet",
    lead: "Vendre, acheter ou simplement connaître la valeur d'un bien : votre message arrive directement chez Marie, et c'est elle qui vous répond, sous 24 heures. Pas de standard, pas de centre d'appel.",
    direct: "En direct",
    next: "Ce qui se passe ensuite",
    reviewText: "Vous avez vendu ou acheté avec Marie ?",
    reviewLink: "Laisser un avis Google",
    steps: [
      "Marie lit votre message et vous rappelle, ou vous répond par e-mail, sous 24 heures.",
      "Vous faites le point ensemble sur votre projet, vos délais et vos questions.",
      "Si vous le souhaitez, elle vous propose une estimation ou une visite, sans engagement.",
    ],
    form: {
      lang: "fr", aria: "Écrire à Marie", name: "Nom et prénom", email: "E-mail", phone: "Téléphone", optional: "facultatif",
      phoneHelp: "Si vous préférez un appel à un e-mail.", subject: "Objet", choose: "Choisir",
      subjects: SUBJECTS.map((s) => [s[0], s[1]]), message: "Votre message",
      messagePh: "Le bien, le quartier, votre calendrier…", submit: "Envoyer mon message", sending: "Envoi en cours…",
      success: "Merci, votre message est bien arrivé. Marie vous répond sous 24 heures.",
      error: "Une erreur est survenue. Réessayez ou appelez Marie au 07 52 04 98 78.",
      privacy: "Vos coordonnées servent uniquement à vous répondre. Elles ne sont jamais transmises à des tiers.",
    },
  },
  en: {
    eyebrow: "Contact",
    h1: "Let's talk about your plans",
    lead: "Selling, buying or simply curious about what a property is worth: your message goes straight to Marie, and she replies herself within 24 hours, in English or French. No switchboard, no call centre.",
    direct: "Direct line",
    next: "What happens next",
    reviewText: "Have you sold or bought with Marie?",
    reviewLink: "Leave a Google review",
    steps: [
      "Marie reads your message and calls or emails you back within 24 hours, at a time that suits your time zone.",
      "You talk through your plans, your timing and your questions.",
      "If you wish, she arranges a valuation or a visit, with no commitment.",
    ],
    form: {
      lang: "en", aria: "Write to Marie", name: "Full name", email: "Email", phone: "Phone", optional: "optional",
      phoneHelp: "Include your country code if you would like a call, for example +1 or +44.", subject: "Subject", choose: "Choose",
      subjects: SUBJECTS.map((s) => [s[0], s[2]]), message: "Your message",
      messagePh: "The property, the neighbourhood, your timing, the best time to call…", submit: "Send my message", sending: "Sending…",
      success: "Thank you, your message has arrived. Marie will reply within 24 hours.",
      error: "Something went wrong. Please try again or call Marie on +33 7 52 04 98 78.",
      privacy: "Your details are only used to reply to you. They are never passed on to third parties.",
    },
  },
};

export default function ContactPage({ lang = "fr" }) {
  const c = C[lang];
  return (
    <main className="vp">
      <section className="vp-wrap cp-wrap">
        <div className="vp-main">
          <Breadcrumb items={[{ name: c.eyebrow }]} lang={lang} />
          <h1>{c.h1}</h1>
          <p className="vp-lead">{c.lead}</p>
          <ContactForm t={c.form} />
        </div>
        <aside className="vp-aside" aria-label={c.direct}>
          <div className="cp-photo"><Image src="/marie-seine.jpg" alt={AGENT_NAME} fill sizes="(max-width: 960px) 92vw, 360px" quality={75} /></div>
          <p className="vp-agent-name">{AGENT_NAME}</p>
          <p className="vp-call">{c.direct}<a href={`tel:${PHONE}`} data-track={`contact_tel_${lang}`}>{lang === "en" ? PHONE_DISPLAY_INTL : PHONE_DISPLAY}</a></p>
          <p className="cp-mail"><a href={`mailto:${EMAIL}`} data-track={`contact_mail_${lang}`}>{EMAIL}</a></p>
          <p className="vp-aside-title">{c.next}</p>
          <ol className="vp-steps">
            {c.steps.map((s, i) => <li key={i}><span className="vp-step-num">{String(i + 1).padStart(2, "0")}</span><span><span>{s}</span></span></li>)}
          </ol>
          <p className="cp-review">{c.reviewText} <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener" data-track={`contact_avis_${lang}`}>{c.reviewLink}</a></p>
        </aside>
      </section>
    </main>
  );
}
