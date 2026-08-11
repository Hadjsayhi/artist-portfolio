import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Zacharo Karakonstanti for enquiries about artworks, exhibitions, collaborations and commissions.",
};

export default function ContactPage() {
  return (
    <main className="contact-page">

      <section className="contact-intro">
        <p className="contact-label">Contact</p>

        <h1>
          Get in
          <br />
          touch.
        </h1>

        <p className="contact-text">
          For enquiries about available works, exhibitions,
          collaborations or commissions, please get in touch.
        </p>
      </section>

      <section className="contact-links">

        <a
          href="mailto:zacharokarakonstanti@gmail.com"
          className="contact-link"
        >
          <span>Email</span>
          <strong>zacharokarakonstanti@gmail.com</strong>
          <span className="contact-arrow">↗</span>
        </a>

        <a
          href="https://www.instagram.com/za_cha_ro/"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>Instagram</span>
          <strong>@za_cha_ro</strong>
          <span className="contact-arrow">↗</span>
        </a>

        <a
          href="https://www.etsy.com/shop/ZacharoKarakonstanti"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>Etsy</span>
          <strong>ZacharoKarakonstanti</strong>
          <span className="contact-arrow">↗</span>
        </a>

        <a
          href="https://www.saatchiart.com/en-gr/zaharoartstudio"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-link"
        >
          <span>Saatchi Art</span>
          <strong>Zaharo Art Studio</strong>
          <span className="contact-arrow">↗</span>
        </a>

      </section>

    </main>
  );
}
