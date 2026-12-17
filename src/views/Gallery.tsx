import Link from "next/link";
import ArtworkGrid from "@/components/ArtworkGrid";
import { artworks } from "@/data/artworks";
import { labels, pageHref, workCount, type Locale } from "@/data/locale";

export default function Gallery({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <main id="content" className="gallery-page">
      <header className="gallery-header works-heading">
        <div><h1>{t.works}</h1><p>{workCount(locale, artworks.length)}</p></div>
        <Link href={pageHref(locale, "/collections")}>{t.allCollections}</Link>
      </header>
      <ArtworkGrid items={artworks} locale={locale} />
    </main>
  );
}
