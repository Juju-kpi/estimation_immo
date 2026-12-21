// Mentions légales (/mentions-legales et /en/legal-notice)
import Link from "next/link";
import { Breadcrumb } from "@/components/SeoBits";
import { AGENT_NAME, EMAIL, PHONE, PHONE_DISPLAY, PHONE_DISPLAY_INTL } from "@/lib/site";
import { LEGGETT as L, MARIE_RSAC, HOST } from "@/lib/legal";

const ext = { target: "_blank", rel: "noopener" };

function Fr() {
  return (
    <>
      <h1>Mentions légales</h1>
      <p className="seo-intro">
        Le site sellmyhome.fr présente l'activité de {AGENT_NAME}, conseillère immobilière à Paris et en Île-de-France,
        agent commercial indépendant du réseau {L.name}.
      </p>

      <h2>Éditeur du site</h2>
      <ul className="seo-list">
        <li><strong>{AGENT_NAME}</strong>, conseillère immobilière, exerce en qualité d'agent commercial indépendant, habilitée par {L.name}.</li>
        {MARIE_RSAC && <li>Immatriculation au registre spécial des agents commerciaux : {MARIE_RSAC}.</li>}
        <li>Téléphone : <a href={`tel:${PHONE}`}>{PHONE_DISPLAY}</a> · E-mail : <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        <li>Directrice de la publication : {AGENT_NAME}.</li>
      </ul>

      <h2>Activité de transaction immobilière</h2>
      <p>
        {AGENT_NAME} exerce son activité sous la carte professionnelle de {L.name}, réseau membre de la FNAIM.
        Les mandats de vente sont établis au nom de {L.name}, titulaire de la carte.
      </p>
      <ul className="seo-list">
        <li><strong>{L.name}</strong>, {L.form} au capital de {L.capital}, siège social à {L.seat}, {L.rcs}.</li>
        <li>Carte professionnelle « Transactions sur immeubles et fonds de commerce » n° {L.card}, délivrée par la {L.cardCci}.</li>
        <li>Garantie financière : {L.guarantor}, garantie n° {L.guaranteeNumber}, d'un montant de {L.guaranteeAmount}.</li>
        <li>Assurance responsabilité civile professionnelle : {L.insurer}, police n° {L.insurancePolicy}.</li>
        <li>Activité régie par la loi n° 70-9 du 2 janvier 1970, dite loi Hoguet, et son décret d'application n° 72-678 du 20 juillet 1972.</li>
      </ul>
      <p>Informations légales complètes de {L.name} : <a href={L.legalUrl} {...ext}>leggett-immo.com</a>.</p>

      <h2>Honoraires</h2>
      <p>
        L'estimation proposée sur ce site est gratuite et sans engagement. Le barème des honoraires de {L.name} vous est remis
        avant toute signature de mandat, et sur simple demande à <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>

      <h2>Médiation de la consommation</h2>
      <p>
        En cas de litige, après une réclamation écrite adressée à {L.name}, vous pouvez saisir gratuitement le médiateur de la consommation :
        {" "}{L.mediator}, {L.mediatorAddress}, <a href={L.mediatorUrl} {...ext}>anm-conso.com</a>. La demande doit être introduite
        dans un délai d'un an à compter de votre réclamation écrite.
      </p>

      <h2>Hébergement</h2>
      <p>{HOST.name}, {HOST.address} (<a href={HOST.url} {...ext}>vercel.com</a>).</p>

      <h2>Données personnelles</h2>
      <p>
        Les informations saisies dans les formulaires d'estimation et de contact (nom, coordonnées, description du bien, message) servent
        uniquement à vous rappeler et à répondre à votre demande. Elles sont transmises à {AGENT_NAME} par e-mail, via le prestataire
        d'envoi Resend, et ne sont jamais revendues ni cédées à des fins commerciales. Responsable du traitement : {AGENT_NAME}.
      </p>
      <p>
        Elles sont conservées au plus trois ans après notre dernier échange, sauf obligation légale de conservation plus longue,
        par exemple en cas de mandat ou de vente.
      </p>
      <p>
        Vous pouvez demander l'accès à vos données, leur rectification ou leur suppression, ou vous opposer à leur utilisation, en écrivant
        à <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Vous pouvez aussi adresser une réclamation à la CNIL (<a href="https://www.cnil.fr" {...ext}>cnil.fr</a>).
      </p>
      <p>
        Mesure d'audience : le site utilise Google Analytics et un outil interne de statistiques de visite, qui enregistre un identifiant
        aléatoire dans votre navigateur, les pages consultées, la durée de la visite, l'adresse IP et la localisation approximative (pays, ville).
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes et photographies de ce site appartiennent à {AGENT_NAME}, sauf mention contraire. Les logos Leggett sont la propriété
        de {L.name}. Toute reproduction sans autorisation est interdite.
      </p>

      <div className="seo-internal-links">
        <p>Voir aussi : <Link href="/nous">{AGENT_NAME}</Link> · <Link href="/contact">Contact</Link> · <Link href="/en/legal-notice" hrefLang="en">Legal notice in English</Link></p>
      </div>
    </>
  );
}

function En() {
  return (
    <>
      <h1>Legal notice</h1>
      <p className="seo-intro">
        sellmyhome.fr presents the work of {AGENT_NAME}, a property agent in Paris and the Paris region and an independent agent
        with the {L.name} network. This notice translates the French version, which prevails.
      </p>

      <h2>Publisher</h2>
      <ul className="seo-list">
        <li><strong>{AGENT_NAME}</strong>, property agent, works as an independent commercial agent authorised by {L.name}.</li>
        {MARIE_RSAC && <li>Registered with the special register of commercial agents (RSAC): {MARIE_RSAC}.</li>}
        <li>Phone: <a href={`tel:${PHONE}`}>{PHONE_DISPLAY_INTL}</a> · Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        <li>Publication director: {AGENT_NAME}.</li>
      </ul>

      <h2>Estate agency licence</h2>
      <p>
        {AGENT_NAME} works under the professional licence of {L.name}, a member of FNAIM, the French federation of estate agents.
        Sale mandates are issued in the name of {L.name}, the licence holder.
      </p>
      <ul className="seo-list">
        <li><strong>{L.name}</strong>, {L.form} (limited company) with a share capital of {L.capital}, registered office in {L.seat}, {L.rcs}.</li>
        <li>Professional licence for property transactions (carte professionnelle) no. {L.card}, issued by the {L.cardCci}.</li>
        <li>Financial guarantee: {L.guarantor}, guarantee no. {L.guaranteeNumber}, for {L.guaranteeAmount}.</li>
        <li>Professional liability insurance: {L.insurer}, policy no. {L.insurancePolicy}.</li>
        <li>Activity governed by French law no. 70-9 of 2 January 1970 (loi Hoguet) and implementing decree no. 72-678 of 20 July 1972.</li>
      </ul>
      <p>Full legal information for {L.name}: <a href={L.urlEn} {...ext}>frenchestateagents.com</a>.</p>

      <h2>Fees</h2>
      <p>
        The valuation offered on this site is free, with no commitment. The {L.name} fee schedule is given to you before any mandate
        is signed, and on request at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>

      <h2>Consumer mediation</h2>
      <p>
        In the event of a dispute, after a written complaint to {L.name}, you may refer the matter free of charge to the consumer
        mediator: {L.mediator}, {L.mediatorAddress}, France, <a href={L.mediatorUrl} {...ext}>anm-conso.com</a>, within one year of your written complaint.
      </p>

      <h2>Hosting</h2>
      <p>{HOST.name}, {HOST.addressEn} (<a href={HOST.url} {...ext}>vercel.com</a>).</p>

      <h2>Personal data</h2>
      <p>
        The details you enter in the valuation and contact forms (name, contact details, property description, message) are used only
        to call you back and answer your request. They are sent to {AGENT_NAME} by email through the delivery service Resend, and are never
        sold or shared for marketing purposes. Data controller: {AGENT_NAME}.
      </p>
      <p>They are kept for no more than three years after our last exchange, unless the law requires longer, for example after a mandate or a sale.</p>
      <p>
        You may ask to access, correct or delete your data, or object to its use, by writing to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        You may also complain to the French data protection authority, the CNIL (<a href="https://www.cnil.fr" {...ext}>cnil.fr</a>).
      </p>
      <p>
        Audience measurement: the site uses Google Analytics and an in-house visit statistics tool, which stores a random identifier in your
        browser and records the pages viewed, the length of the visit, the IP address and the approximate location (country, city).
      </p>

      <h2>Intellectual property</h2>
      <p>
        The texts and photographs on this site belong to {AGENT_NAME} unless stated otherwise. The Leggett logos are the property of {L.name}.
        Any reproduction without permission is prohibited.
      </p>

      <div className="seo-internal-links">
        <p>See also: <Link href="/en/marie-houlier">{AGENT_NAME}</Link> · <Link href="/en/contact">Contact</Link> · <Link href="/mentions-legales" hrefLang="fr">Mentions légales en français</Link></p>
      </div>
    </>
  );
}

export default function LegalPage({ lang = "fr" }) {
  const en = lang === "en";
  return (
    <main className="seo-page">
      <Breadcrumb items={[{ name: en ? "Legal notice" : "Mentions légales" }]} lang={lang} />
      {en ? <En /> : <Fr />}
    </main>
  );
}
