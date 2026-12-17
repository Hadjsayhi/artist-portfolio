import Link from "next/link";
import Image from "next/image";
import { portfolioImage } from "@/components/portfolio-image";
import CollectionGrid from "@/components/CollectionGrid";
import { collections } from "@/data/collections";
import { artworks } from "@/data/artworks";
import { labels, pageHref, type Locale } from "@/data/locale";

// Review selection until the artist confirms the homepage artwork.
const featured = artworks.find(({ slug, collectionSlug }) =>
  slug === "hold-me-tight" && collectionSlug === "sweet-home"
) ?? artworks[0];

export default function Home({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <main id="content" className="home">
      <section className="home-hero">
        <div className="home-hero-text">
          <p className="artist-type">{t.role}</p>
          <h1>{t.firstName}<br />{t.lastName}</h1>
          <Link href={pageHref(locale, "/gallery")} className="works-link">{t.exploreWorks}<span className="link-arrow" aria-hidden="true" /></Link>
        </div>
        <figure className="hero-feature">
          <Link
            className="hero-feature-artwork"
            href={pageHref(locale, `/gallery/${featured.collectionSlug}/${featured.slug}`)}
            aria-labelledby="featured-artwork-title"
          >
            <Image src={portfolioImage(featured.image)} alt={featured.title} fill preload sizes="(max-width: 780px) 100vw, 59vw" />
          </Link>
          <figcaption className="hero-feature-caption" id="featured-artwork-title">{featured.title}<span>{collections.find(({ slug }) => slug === featured.collectionSlug)?.title}</span></figcaption>
        </figure>
      </section>
      <section className="selected-collections" aria-labelledby="selected-collections-title">
        <div className="selected-collections-header">
          <h2 id="selected-collections-title">{t.collections}</h2>
          <Link href={pageHref(locale, "/collections")}>{t.allCollections}</Link>
        </div>
        <CollectionGrid locale={locale} items={collections.filter(({ slug }) => slug !== "the-kiss")} />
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
