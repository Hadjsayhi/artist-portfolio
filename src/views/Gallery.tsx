import { labels, type Locale } from "@/data/locale";
import CollectionGrid from "@/components/CollectionGrid";

export default function Gallery({ locale }: { locale: Locale }) {
  return (
    <main id="content" className="gallery-page">
      <header className="gallery-header">
        <h1>{labels[locale].allCollections}</h1>
      </header>
      <CollectionGrid locale={locale} />
    </main>
  );
}
