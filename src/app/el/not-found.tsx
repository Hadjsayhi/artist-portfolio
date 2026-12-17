import Link from "next/link";
import { labels, pageHref } from "@/data/locale";

export default function NotFound() {
  return (
    <main id="content" className="gallery-page">
      <h1>{labels.el.notFound}</h1>
      <Link href={pageHref("el", "/collections")}>{labels.el.allCollections} →</Link>
    </main>
  );
}
