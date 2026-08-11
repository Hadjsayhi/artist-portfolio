import Image from "next/image";
import Link from "next/link";

import { artworks } from "@/data/artworks";
import { collections } from "@/data/collections";

export default function GalleryPage() {
  return (
    <main className="gallery-page">
      <div className="gallery-header">
        <p>Works</p>
        <h1>Selected Collections</h1>
      </div>

      <div className="gallery-grid">
        {collections.map((collection) => {
          const collectionWorks = artworks.filter(
            (artwork) => artwork.collectionSlug === collection.slug
          );

          return (
            <article className="gallery-item" key={collection.id}>
              <Link
                href={`/gallery/${collection.slug}`}
                className="collection-link"
              >
                <Image
                  src={collection.cover}
                  alt={`${collection.title} collection by Zacharo Karakonstanti`}
                  width={900}
                  height={1100}
                />

                <div className="gallery-item-info">
                  <h2>{collection.title}</h2>

                  <p>
                    {collectionWorks.length}{" "}
                    {collectionWorks.length === 1 ? "work" : "works"}
                  </p>
                </div>
              </Link>
            </article>
          );
        })}
      </div>
    </main>
  );
}