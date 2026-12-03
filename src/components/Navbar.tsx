import Link from "next/link";
import LanguageSwitch from "@/components/LanguageSwitch";
import { labels, pageHref, type Locale } from "@/data/locale";

export default function Navbar({ locale }: { locale: Locale }) {
  const t = labels[locale];
  return (
    <header className="site-header">
      <Link href={pageHref(locale, "/")} className="artist-name">{t.name}</Link>
      <nav className="main-nav" aria-label={t.mainNav}>
        <Link href={pageHref(locale, "/gallery")}>{t.works}</Link>
        <Link href={pageHref(locale, "/about")}>{t.about}</Link>
        <Link href={pageHref(locale, "/contact")}>{t.contact}</Link>
        <LanguageSwitch locale={locale} />
      </nav>
    </header>
  );
}
