import { contactEmail, externalLinks } from "@/data/contact";
import { labels, type Locale } from "@/data/locale";

export default function Contact({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <main id="content" className="contact-page">

      <section className={locale === "el" ? "contact-intro contact-intro-el" : "contact-intro"}>
        <h1>{t.contact}</h1>

        <p className="contact-text">{t.contactIntro}</p>
      </section>

      <ul className="contact-links">
        <li><a href={`mailto:${contactEmail}`} className="contact-link">
          <span>Email</span><strong>{contactEmail}</strong>
        </a></li>
        {externalLinks.map(({ label, url, display }) =>
          <li key={label}><a href={url} className="contact-link">
            <span>{label}</span><strong>{display}</strong>
          </a></li>
        )}
      </ul>
    </main>
  );
}
