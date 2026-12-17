import Gallery from "@/views/Gallery";
import { labels } from "@/data/locale";

export const metadata = { title: labels.el.works };

export default function Page() {
  return <Gallery locale="el" />;
}
