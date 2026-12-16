"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pageHref, type Locale } from "@/data/locale";

export default function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname() || "/";
  const other = locale === "en" ? "el" : "en";
  const path = locale === "el" ? (pathname.replace(/^\/el(?=\/|$)/, "") || "/") : pathname;
  return (
    <Link
      href={pageHref(other, path)}
      lang={other}
      hrefLang={other}
      aria-label={other === "el" ? "Ελληνικά" : "English"}
      className="language-switch"
    >
      {other === "el" ? "Ελληνικά" : "English"}
    </Link>
  );
}
