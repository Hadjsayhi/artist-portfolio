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
    robots: process.env.NEXT_PUBLIC_LAUNCH_READY === "true" ? undefined : { index: false, follow: false },
    authors: [{ name: t.name }],
    openGraph: { title, description: t.siteDescription, type: "website", locale: locale === "el" ? "el_GR" : "en" },
  };
}

export default function SiteLayout({ children, locale }: { children: ReactNode; locale: Locale }) {
  return (
    <html lang={locale}>
      <body>
        <a className="skip" href="#content">{locale === "el" ? "Μετάβαση στο περιεχόμενο" : "Skip to content"}</a>
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  );
}
