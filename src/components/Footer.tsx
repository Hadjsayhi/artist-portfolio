import Link from "next/link";
import { labels, pageHref, type Locale } from "@/data/locale";

export default function Footer({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <footer className="site-footer">
      <span>© {t.name}</span>
      <Link href={pageHref(locale, "/contact")}>{t.contact}</Link>
    </footer>
  );
}
