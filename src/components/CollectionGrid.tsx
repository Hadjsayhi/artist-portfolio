import { pageHref, workCount, type Locale } from "@/data/locale";
import Image from "next/image";
import { portfolioImage } from "@/components/portfolio-image";
import Link from "next/link";
import { artworks } from "@/data/artworks";
import { collections } from "@/data/collections";

export default function CollectionGrid({ locale, items = collections }: {
  locale: Locale;
  items?: typeof collections;
}) {
  return (
    <div className="gallery-grid">
      {items.map(collection => {
        const collectionWorks = artworks.filter(artwork => artwork.collectionSlug === collection.slug);
        return (
          <article className="gallery-item" key={collection.id}>
            <Link href={pageHref(locale, `/gallery/${collection.slug}`)} className="collection-link">
              <span className="collection-cover">
                <Image src={portfolioImage(collection.cover)} alt="" fill sizes="(max-width: 730px) 50vw, 25vw" />
              </span>
              <div className="gallery-item-info">
                <span>{collection.title}</span>
                <p>{workCount(locale, collectionWorks.length)}</p>
              </div>
            </Link>
          </article>
        );
      })}
    </div>
  );
}
