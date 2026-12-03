import Gallery from "@/views/Gallery";
import { labels } from "@/data/locale";

export const metadata = { title: labels.en.collections };

export default function Page() {
  return <Gallery locale="en" />;
}
