import Gallery from "@/views/Gallery";
import { labels } from "@/data/locale";

export const metadata = { title: labels.en.works };

export default function Page() {
  return <Gallery locale="en" />;
}
