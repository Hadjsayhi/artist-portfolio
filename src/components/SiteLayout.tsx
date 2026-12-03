import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { labels, type Locale } from "@/data/locale";

export function siteMetadata(locale: Locale): Metadata {
  const t = labels[locale];
  const title = `${t.name} · ${t.role}`;
  return {
    title: { default: title, template: `%s · ${t.name}` },
    description: t.siteDescription,
    authors: [{ name: t.name }],
    openGraph: { title, description: t.siteDescription, type: "website", locale: locale === "el" ? "el_GR" : "en" },
  };
}

export default function SiteLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={locale} data-scroll-behavior="smooth" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  );
}
