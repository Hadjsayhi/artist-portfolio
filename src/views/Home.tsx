import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";
import { labels, pageHref, type Locale } from "@/data/locale";

export default function Home({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <main className="home">
      <section className="home-hero">
        <div className="home-hero-text">
          <p className="artist-type">{t.role}</p>
          <h1>{t.firstName}<br />{t.lastName}</h1>
          <p className="hero-description">{t.heroDescription}</p>
          <Link href={pageHref(locale, "/gallery")} className="works-link">{t.exploreWorks} →</Link>
        </div>
        <HeroCarousel locale={locale} />
      </section>
      <section className="home-about">
        <p>{t.aboutArtist}</p>
        <div>
          <h2>{t.profile}</h2>
          <Link href={pageHref(locale, "/about")}>{t.discoverArtist} →</Link>
        </div>
      </section>
    </main>
  );
}
