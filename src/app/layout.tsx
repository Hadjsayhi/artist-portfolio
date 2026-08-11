import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Zacharo Karakonstanti — Painter & Visual Artist",
    template: "%s — Zacharo Karakonstanti",
  },

  description:
    "Official portfolio of Zacharo Karakonstanti, a painter and visual artist based in Greece.",

  keywords: [
    "Zacharo Karakonstanti",
    "painter",
    "visual artist",
    "Greek artist",
    "contemporary art",
    "painting",
    "art portfolio",
  ],

  authors: [
    {
      name: "Zacharo Karakonstanti",
    },
  ],

  creator: "Zacharo Karakonstanti",

  openGraph: {
    title: "Zacharo Karakonstanti — Painter & Visual Artist",
    description:
      "Official portfolio of Zacharo Karakonstanti, a painter and visual artist based in Greece.",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Zacharo Karakonstanti — Painter & Visual Artist",
    description:
      "Official portfolio of Zacharo Karakonstanti, a painter and visual artist based in Greece.",
  },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
  lang="en"
  data-scroll-behavior="smooth"
  className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
    <body className="min-h-full flex flex-col">
  <Navbar />

  {children}

  <Footer />
</body>
    </html>
  );
}
