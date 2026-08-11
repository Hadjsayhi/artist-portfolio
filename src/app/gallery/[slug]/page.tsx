import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { artworks } from "@/data/artworks";
import { collections } from "@/data/collections";

type CollectionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;

  const collection = collections.find(
    (collection) => collection.slug === slug
  );

  if (!collection) {
    return {
      title: "Collection Not Found",
    };
  }

  return {
    title: collection.title,
    description:
      collection.description ||
      `Explore the ${collection.title} collection by Zacharo Karakonstanti.`,
  };
}

export default async function CollectionPage({
  params,
}: CollectionPageProps) {
  const { slug } = await params;

  // Βρίσκουμε τη συγκεκριμένη συλλογή
  const collection = collections.find(
    (collection) => collection.slug === slug
  );

  if (!collection) {
    notFound();
  }

  // Βρίσκουμε όλα τα έργα της συλλογής
  const collectionWorks = artworks.filter(
    (artwork) => artwork.collectionSlug === collection.slug
  );

  // Βρίσκουμε σε ποια θέση βρίσκεται η τωρινή συλλογή
  const currentCollectionIndex = collections.findIndex(
    (item) => item.slug === collection.slug
  );

  // Προηγούμενη συλλογή
  const previousCollection =
    currentCollectionIndex > 0
      ? collections[currentCollectionIndex - 1]
      : null;

  // Επόμενη συλλογή
  const nextCollection =
    currentCollectionIndex < collections.length - 1
      ? collections[currentCollectionIndex + 1]
      : null;

  return (
    <main className="collection-page">

      {/* =========================
          COLLECTION HEADER
      ========================= */}

      <header className="collection-header">
        <Link href="/gallery" className="back-to-gallery">
          ← All collections
        </Link>

        <p className="collection-label">
          Collection
        </p>

        <h1>{collection.title}</h1>

        <p className="collection-count">
          {collectionWorks.length}{" "}
          {collectionWorks.length === 1 ? "work" : "works"}
        </p>

        {collection.description && (
          <p className="collection-description">
            {collection.description}
          </p>
        )}
      </header>


      {/* =========================
          COLLECTION ARTWORKS
      ========================= */}

      <div className="collection-grid">
        {collectionWorks.map((artwork, index) => (
          <article
            className="collection-artwork"
            key={artwork.id}
          >
            <Link
              href={`/gallery/${collection.slug}/${artwork.slug}`}
              className="collection-artwork-link"
            >
              <Image
                src={artwork.image}
                alt={`${artwork.title} by Zacharo Karakonstanti`}
                width={1000}
                height={1200}
                priority={index === 0}
              />

              <p>{artwork.title}</p>
            </Link>
          </article>
        ))}
      </div>


      {/* =========================
          CHANGE COLLECTION
      ========================= */}

      <nav className="collection-switcher">

        {/* PREVIOUS COLLECTION */}

        <div className="collection-switcher-side">
          {previousCollection && (
            <Link href={`/gallery/${previousCollection.slug}`}>
              <span className="collection-switcher-arrow">
                ←
              </span>

              <div>
                <small>Previous collection</small>
                <strong>
                  {previousCollection.title}
                </strong>
              </div>
            </Link>
          )}
        </div>


        {/* ALL COLLECTIONS */}

        <div className="collection-switcher-center">
          <Link href="/gallery">
            All Collections
          </Link>
        </div>


        {/* NEXT COLLECTION */}

        <div className="collection-switcher-side collection-switcher-next">
          {nextCollection && (
            <Link href={`/gallery/${nextCollection.slug}`}>
              <div>
                <small>Next collection</small>
                <strong>
                  {nextCollection.title}
                </strong>
              </div>

              <span className="collection-switcher-arrow">
                →
              </span>
            </Link>
          )}
        </div>

      </nav>

    </main>
  );
}
