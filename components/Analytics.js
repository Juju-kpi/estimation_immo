import Script from "next/script";

// Google Analytics chargé après l'interactivité (non bloquant) + suivi des clics téléphone et email
export default function Analytics() {
  return (
    <>
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-JG8JD68V5T" strategy="lazyOnload" />
      <Script id="google-analytics" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','G-JG8JD68V5T');document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href^="mailto:"]');if(a&&window.gtag){gtag('event',a.href.indexOf('tel:')===0?'click_to_call':'click_to_email',{page_path:location.pathname});}});`}</Script>
    </>
  );
}
