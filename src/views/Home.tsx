import Link from "next/link";
import Image from "next/image";
import { artworks } from "@/data/artworks";
import { labels, pageHref, type Locale } from "@/data/locale";

// Review selection until the artist confirms the homepage artwork.
const featured = artworks.find(({ slug, collectionSlug }) =>
  slug === "hold-me-tight" && collectionSlug === "sweet-home"
) ?? artworks[0];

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
        <figure className="hero-feature">
          <Link
            className="hero-feature-artwork"
            href={pageHref(locale, `/gallery/${featured.collectionSlug}/${featured.slug}`)}
            aria-labelledby="featured-artwork-title"
          >
            <Image src={featured.image} alt={featured.title} fill preload sizes="(max-width: 650px) 100vw, 50vw" />
          </Link>
          <figcaption className="hero-feature-caption" id="featured-artwork-title">{featured.title}</figcaption>
        </figure>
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
