import { labels, type Locale } from "@/data/locale";

export default function Contact({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <main className="contact-page">

      <section className={locale === "el" ? "contact-intro contact-intro-el" : "contact-intro"}>
        <p className="contact-label">{t.contact}</p>

        <h1>{locale === "el" ? t.contactHeading : <>Get in<br />touch.</>}</h1>

        <p className="contact-text">{t.contactIntro}</p>
      </section>

      <section className="contact-links">

        <a
          href="mailto:zacharokarakonstanti@gmail.com"
          className="contact-link"
        >
          <span>Email</span>
          <strong>zacharokarakonstanti@gmail.com</strong>
          <span className="contact-arrow" aria-hidden="true">↗</span>
        </a>

        <a
          href="https://www.instagram.com/za_cha_ro/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>Instagram</span>
          <strong>@za_cha_ro</strong>
          <span className="contact-arrow" aria-hidden="true">↗</span>
        </a>

        <a
          href="https://www.etsy.com/shop/ZacharoKarakonstanti"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>Etsy</span>
          <strong>ZacharoKarakonstanti</strong>
          <span className="contact-arrow" aria-hidden="true">↗</span>
        </a>

        <a
          href="https://www.saatchiart.com/en-gr/zaharoartstudio"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>Saatchi Art</span>
          <strong>Zaharo Art Studio</strong>
          <span className="contact-arrow" aria-hidden="true">↗</span>
        </a>

      </section>

    </main>
  );
}
