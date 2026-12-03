import { labels, pageHref, workCount, type Locale } from "@/data/locale";
import Image from "next/image";
import Link from "next/link";

import { artworks } from "@/data/artworks";
import { collections } from "@/data/collections";

export default function Gallery({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <main className="gallery-page">
      <div className="gallery-header">
        <p>{t.works}</p>
        <h1>{t.collections}</h1>
      </div>

      <div className="gallery-grid">
        {collections.map((collection) => {
          const collectionWorks = artworks.filter(
            (artwork) => artwork.collectionSlug === collection.slug
          );

          return (
            <article className="gallery-item" key={collection.id}>
              <Link
                href={pageHref(locale, `/gallery/${collection.slug}`)}
                className="collection-link"
              >
                <Image
                  src={collection.cover}
                  alt=""
                  width={900}
                  height={1100}
                  sizes="(max-width: 650px) 50vw, (max-width: 1000px) 33vw, 25vw"
                />

                <div className="gallery-item-info">
                  <h2>{collection.title}</h2>

                  <p>
                    {workCount(locale, collectionWorks.length)}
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