import Contact from "@/views/Contact";
import { labels } from "@/data/locale";

export const metadata = { title: labels.en.contact };

export default function Page() {
  return <Contact locale="en" />;
}
