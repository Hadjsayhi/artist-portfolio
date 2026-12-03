"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { artworks } from "@/data/artworks";
import { collections } from "@/data/collections";
import { labels, pageHref, type Locale } from "@/data/locale";

export default function HeroCarousel({ locale }: { locale: Locale }) {
  const t = labels[locale];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentArtwork = artworks[currentIndex];

  const currentCollection = collections.find(
    (collection) =>
      collection.slug === currentArtwork.collectionSlug
  );

  function previousArtwork() {
    setCurrentIndex((current) =>
      current === 0 ? artworks.length - 1 : current - 1
    );
  }

  function nextArtwork() {
    setCurrentIndex((current) =>
      current === artworks.length - 1 ? 0 : current + 1
    );
  }

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentIndex((current) =>
        current === artworks.length - 1 ? 0 : current + 1
      );
    }, 2500);

    return () => {
      clearInterval(timer);
    };
  }, [isPlaying]);

  return (
    <section className="hero-carousel" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setIsPlaying(false);
    }}>

      <div
        className="hero-carousel-stage"
      >

        <button
          type="button"
          className="hero-carousel-arrow hero-carousel-arrow-left"
          onClick={previousArtwork}
          aria-label={t.previousArtwork}
        >
          ←
        </button>

        <Link
          href={pageHref(locale, `/gallery/${currentArtwork.collectionSlug}/${currentArtwork.slug}`)}
          className="hero-carousel-artwork"
        >
          <Image
            src={currentArtwork.image}
            alt={currentArtwork.title}
            fill
            priority={currentIndex === 0}
            sizes="(max-width: 650px) 100vw, 50vw"
          />
        </Link>

        <button
          type="button"
          className="hero-carousel-arrow hero-carousel-arrow-right"
          onClick={nextArtwork}
          aria-label={t.nextArtwork}
        >
          →
        </button>

      </div>

      <div className="hero-carousel-info">

        <div>
          <Link
            href={pageHref(locale, `/gallery/${currentArtwork.collectionSlug}/${currentArtwork.slug}`)}
            className="hero-carousel-title"
          >
            {currentArtwork.title}
          </Link>

          {currentCollection && (
            <Link
              href={pageHref(locale, `/gallery/${currentCollection.slug}`)}
              className="hero-carousel-collection"
            >
              {currentCollection.title}
            </Link>
          )}
        </div>

        <button type="button" className="carousel-play" onClick={() => setIsPlaying((playing) => !playing)}>
          {isPlaying ? t.pause : t.play}
        </button>

        <span className="hero-carousel-counter">
          {String(currentIndex + 1).padStart(2, "0")}
          {" / "}
          {String(artworks.length).padStart(2, "0")}
        </span>

      </div>

    </section>
  );
}
