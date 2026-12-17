import { contactEmail } from "@/data/contact";
import { labels, pageHref, type Locale } from "@/data/locale";
import type { Metadata } from "next";
import ArtworkViewer from "@/components/ArtworkViewer";
import Link from "next/link";
import { notFound } from "next/navigation";

import { artworks } from "@/data/artworks";
import { collections } from "@/data/collections";

type ArtworkPageProps = {
  params: Promise<{
    slug: string;
    artworkSlug: string;
  }>;
};

export async function artworkMetadata({ params }: ArtworkPageProps, locale: Locale): Promise<Metadata> {
  const { slug, artworkSlug } = await params;

  const collection = collections.find(
    (collection) => collection.slug === slug
  );

  const artwork = artworks.find(
    (artwork) =>
      artwork.slug === artworkSlug &&
      artwork.collectionSlug === slug
  );

  if (!collection || !artwork) {
    return {
      title: labels[locale].notFound,
    };
  }

  return {
    title: artwork.title,
    description: locale === "el"
      ? `${artwork.title}, από τη συλλογή ${collection.title} της Ζαχαρούλας Καρακωνσταντή.`
      : `${artwork.title}, from the ${collection.title} collection by Zacharo Karakonstanti.`,
  };
}

export default async function Artwork({ params, locale }: ArtworkPageProps & { locale: Locale }) {
  const t = labels[locale];
  const { slug, artworkSlug } = await params;

  const collection = collections.find(
    (collection) => collection.slug === slug
  );

  const collectionWorks = artworks.filter(
    (artwork) => artwork.collectionSlug === slug
  );

  const currentArtworkIndex = collectionWorks.findIndex(
    (artwork) => artwork.slug === artworkSlug
  );

  const artwork = collectionWorks[currentArtworkIndex];

  if (!collection || !artwork) {
    notFound();
  }

  const detailsLabels = locale === "el" ? {
    year: "Χρονολογία", dimensions: "Διαστάσεις", materials: "Υλικά", technique: "Τεχνική",
    availability: "Διαθεσιμότητα", available: "Διαθέσιμο", sold: "Πωλημένο", private: "Ιδιωτική συλλογή",
  } : {
    year: "Year", dimensions: "Dimensions", materials: "Materials", technique: "Technique",
    availability: "Availability", available: "Available", sold: "Sold", private: "Private collection",
  };
  const details = [
    [detailsLabels.year, artwork.year],
    [detailsLabels.dimensions, artwork.dimensions],
    [detailsLabels.materials, artwork.materials?.[locale]],
    [detailsLabels.technique, artwork.technique?.[locale]],
    [detailsLabels.availability, artwork.availability && detailsLabels[artwork.availability]],
  ].filter((entry): entry is [string, string] => !!entry[1]);

  // Previous / Next artwork
  const previousArtwork =
    currentArtworkIndex > 0
      ? collectionWorks[currentArtworkIndex - 1]
      : null;

  const nextArtwork =
    currentArtworkIndex < collectionWorks.length - 1
      ? collectionWorks[currentArtworkIndex + 1]
      : null;

  // Previous / Next collection
  const currentCollectionIndex = collections.findIndex(
    (item) => item.slug === collection.slug
  );

  const previousCollection =
    currentCollectionIndex > 0
      ? collections[currentCollectionIndex - 1]
      : null;

  const nextCollection =
    currentCollectionIndex < collections.length - 1
      ? collections[currentCollectionIndex + 1]
      : null;

  return (
    <main id="content" className="artwork-page-single">

      {/* ARTWORK VIEWER */}
      <section className="single-artwork-viewer">

        {previousArtwork && (
          <Link
            href={pageHref(locale, `/gallery/${collection.slug}/${previousArtwork.slug}`)}
            className="single-artwork-arrow single-artwork-arrow-left"
            aria-label={`${t.previousArtwork}: ${previousArtwork.title}`}
          >
            ←
          </Link>
        )}

        <ArtworkViewer
          slides={collectionWorks.map(({ title, image }) => ({ title, image }))}
          initialIndex={currentArtworkIndex}
          locale={locale}
        />

        {nextArtwork && (
          <Link
            href={pageHref(locale, `/gallery/${collection.slug}/${nextArtwork.slug}`)}
            className="single-artwork-arrow single-artwork-arrow-right"
            aria-label={`${t.nextArtwork}: ${nextArtwork.title}`}
          >
            →
          </Link>
        )}

      </section>


      {/* TITLE + DESCRIPTION */}
      <section className="single-artwork-info">

        <div className="single-artwork-title">
          <span>{t.artwork}</span>

          <h1>{artwork.title}</h1>

          <Link href={pageHref(locale, `/gallery/${collection.slug}`)}>
            {collection.title} →
          </Link>
        </div>

        <div className="single-artwork-description">
          {!!details.length && <dl className="artwork-facts">
            {details.map(([label, fact]) => <div key={label}><dt>{label}</dt><dd>{fact}</dd></div>)}
          </dl>}
          {artwork.description?.[locale] && <p>{artwork.description[locale]}</p>}
          {artwork.availability === "available" && artwork.etsy && <a href={artwork.etsy}>Etsy</a>}
          {artwork.availability === "available" && artwork.saatchi && <a href={artwork.saatchi}>Saatchi Art</a>}
          <a href={`mailto:${contactEmail}?subject=${encodeURIComponent(artwork.title)}`}>{t.askArtwork}</a>
        </div>

      </section>


      {/* COLLECTION NAVIGATION */}
      <nav className="single-collection-navigation">

        <div className="single-collection-side">
          {previousCollection && (
            <Link href={pageHref(locale, `/gallery/${previousCollection.slug}`)}>
              <span className="collection-circle">←</span>

              <div>
                <small>{t.previousCollection}</small>
                <strong>{previousCollection.title}</strong>
              </div>
            </Link>
          )}
        </div>


        <Link
          href={pageHref(locale, "/collections")}
          className="all-collections-link"
        >
          {t.allCollections}
        </Link>


        <div className="single-collection-side single-collection-next">
          {nextCollection && (
            <Link href={pageHref(locale, `/gallery/${nextCollection.slug}`)}>
              <div>
                <small>{t.nextCollection}</small>
                <strong>{nextCollection.title}</strong>
              </div>

              <span className="collection-circle">→</span>
            </Link>
          )}
        </div>

      </nav>

    </main>
  );
}
