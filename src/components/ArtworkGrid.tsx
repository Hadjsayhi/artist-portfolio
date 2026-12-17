import Image from "next/image";
import Link from "next/link";
import { artworks } from "@/data/artworks";
import { pageHref, type Locale } from "@/data/locale";
import { portfolioImage } from "./portfolio-image";

export default function ArtworkGrid({ items, locale }: { items: typeof artworks; locale: Locale }) {
  return (
    <div className="collection-grid artwork-grid">
      {items.map(artwork => (
        <article className="collection-artwork" key={artwork.id}>
          <Link className="collection-artwork-link" href={pageHref(locale, `/gallery/${artwork.collectionSlug}/${artwork.slug}`)}>
            <span className="collection-cover">
              <Image src={portfolioImage(artwork.image)} alt="" fill sizes="(max-width: 730px) 50vw, 25vw" />
            </span>
            <p>{artwork.title}</p>
          </Link>
        </article>
      ))}
    </div>
  );
}
