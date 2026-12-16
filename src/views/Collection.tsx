import { labels, pageHref, workCount, type Locale } from "@/data/locale";
import type { Metadata } from "next";
import Image from "next/image";
import { portfolioImage } from "@/components/portfolio-image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { artworks } from "@/data/artworks";
import { collections } from "@/data/collections";

type CollectionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function collectionMetadata({ params }: CollectionPageProps, locale: Locale): Promise<Metadata> {
  const { slug } = await params;

  const collection = collections.find(
    (collection) => collection.slug === slug
  );

  if (!collection) {
    return {
      title: labels[locale].notFound,
    };
  }

  return {
    title: collection.title,
    description:
      (locale === "el" ? collection.descriptionEl : collection.description) ||
      (locale === "el" ? `Η συλλογή ${collection.title} της Ζαχαρούλας Καρακωνσταντή.` : `Explore the ${collection.title} collection by Zacharo Karakonstanti.`),
  };
}

export default async function Collection({ params, locale }: CollectionPageProps & { locale: Locale }) {
  const t = labels[locale];
  const { slug } = await params;

  // Βρίσκουμε τη συγκεκριμένη συλλογή
  const collection = collections.find(
    (collection) => collection.slug === slug
  );

  if (!collection) {
    notFound();
  }

  const description = locale === "el" ? collection.descriptionEl : collection.description;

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
    <main id="content" className="collection-page">

      {/* =========================
          COLLECTION HEADER
      ========================= */}

      <header className="collection-header">
        <Link href={pageHref(locale, "/gallery")} className="back-to-gallery">
          ← {t.allCollections}
        </Link>

        <p className="collection-label">
          {t.collection}
        </p>

        <h1>{collection.title}</h1>

        <p className="collection-count">
          {workCount(locale, collectionWorks.length)}
        </p>

        {description && (
          <p className="collection-description">
            {description}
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
              href={pageHref(locale, `/gallery/${collection.slug}/${artwork.slug}`)}
              className="collection-artwork-link"
            >
              <span className="collection-cover"><Image
                src={portfolioImage(artwork.image)}
                alt=""
                fill
                sizes="(max-width: 650px) 50vw, 25vw"
                priority={index === 0}
              /></span>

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
            <Link href={pageHref(locale, `/gallery/${previousCollection.slug}`)}>
              <span className="collection-switcher-arrow">
                ←
              </span>

              <div>
                <small>{t.previousCollection}</small>
                <strong>
                  {previousCollection.title}
                </strong>
              </div>
            </Link>
          )}
        </div>


        {/* ALL COLLECTIONS */}

        <div className="collection-switcher-center">
          <Link href={pageHref(locale, "/gallery")}>
            {t.allCollections}
          </Link>
        </div>


        {/* NEXT COLLECTION */}

        <div className="collection-switcher-side collection-switcher-next">
          {nextCollection && (
            <Link href={pageHref(locale, `/gallery/${nextCollection.slug}`)}>
              <div>
                <small>{t.nextCollection}</small>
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
