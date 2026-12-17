import Link from "next/link";
import { labels, pageHref } from "@/data/locale";

export default function NotFound() {
  return (
    <main id="content" className="gallery-page">
      <h1>{labels.en.notFound}</h1>
      <Link href={pageHref("en", "/collections")}>{labels.en.allCollections} →</Link>
    </main>
  );
}
