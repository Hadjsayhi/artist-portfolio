import Contact from "@/views/Contact";
import { labels } from "@/data/locale";

export const metadata = { title: labels.el.contact };

export default function Page() {
  return <Contact locale="el" />;
}
