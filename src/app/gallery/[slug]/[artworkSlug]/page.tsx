import type { Metadata } from "next";
import Image from "next/image";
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

export async function generateMetadata({
  params,
}: ArtworkPageProps): Promise<Metadata> {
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
      title: "Artwork Not Found",
    };
  }

  return {
    title: artwork.title,
    description: `${artwork.title}, from the ${collection.title} collection by Zacharo Karakonstanti.`,
  };
}

export default async function ArtworkPage({
  params,
}: ArtworkPageProps) {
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
    <main className="artwork-page-single">

      {/* ARTWORK VIEWER */}
      <section className="single-artwork-viewer">

        {previousArtwork && (
          <Link
            href={`/gallery/${collection.slug}/${previousArtwork.slug}`}
            className="single-artwork-arrow single-artwork-arrow-left"
            aria-label={`Previous artwork: ${previousArtwork.title}`}
          >
            ←
          </Link>
        )}

        <div className="single-artwork-image">
          <Image
            src={artwork.image}
            alt={`${artwork.title} by Zacharo Karakonstanti`}
            fill
            priority
            sizes="100vw"
          />
        </div>

        {nextArtwork && (
          <Link
            href={`/gallery/${collection.slug}/${nextArtwork.slug}`}
            className="single-artwork-arrow single-artwork-arrow-right"
            aria-label={`Next artwork: ${nextArtwork.title}`}
          >
            →
          </Link>
        )}

      </section>


      {/* TITLE + DESCRIPTION */}
      <section className="single-artwork-info">

        <div className="single-artwork-title">
          <span>Artwork</span>

          <h1>{artwork.title}</h1>

          <Link href={`/gallery/${collection.slug}`}>
            {collection.title} →
          </Link>
        </div>

        <div className="single-artwork-description">
          <span>About the work</span>

          <p>
            Artwork description will be added here.
          </p>
        </div>

      </section>


      {/* COLLECTION NAVIGATION */}
      <nav className="single-collection-navigation">

        <div className="single-collection-side">
          {previousCollection && (
            <Link href={`/gallery/${previousCollection.slug}`}>
              <span className="collection-circle">←</span>

              <div>
                <small>Previous collection</small>
                <strong>{previousCollection.title}</strong>
              </div>
            </Link>
          )}
        </div>


        <Link
          href="/gallery"
          className="all-collections-link"
        >
          All Collections
        </Link>


        <div className="single-collection-side single-collection-next">
          {nextCollection && (
            <Link href={`/gallery/${nextCollection.slug}`}>
              <div>
                <small>Next collection</small>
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
