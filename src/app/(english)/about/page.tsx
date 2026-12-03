import About from "@/views/About";
import { labels } from "@/data/locale";

export const metadata = { title: labels.en.about };

export default function Page() {
  return <About locale="en" />;
}
