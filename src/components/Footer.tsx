import { labels, type Locale } from "@/data/locale";

export default function Footer({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <footer className="site-footer">
      <div className="footer-name">
        <p>{t.name}</p>
        <p>{t.role}</p>
      </div>

      <div className="footer-links">
        <a
          href="https://www.instagram.com/za_cha_ro/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram ↗
        </a>

        <a
          href="https://www.etsy.com/shop/ZacharoKarakonstanti"
          target="_blank"
          rel="noopener noreferrer"
        >
          Etsy ↗
        </a>

        <a
          href="https://www.saatchiart.com/en-gr/zaharoartstudio"
          target="_blank"
          rel="noopener noreferrer"
        >
          Saatchi Art ↗
        </a>
      </div>

      <p className="footer-copyright">
        © 2026 {t.name}
      </p>
    </footer>
  );
}
