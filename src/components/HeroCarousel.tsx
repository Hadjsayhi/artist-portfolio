"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { artworks } from "@/data/artworks";
import { collections } from "@/data/collections";

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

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
    if (isPaused) {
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
  }, [currentIndex, isPaused]);

  return (
    <section className="hero-carousel">

      <div
        className="hero-carousel-stage"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >

        <button
          type="button"
          className="hero-carousel-arrow hero-carousel-arrow-left"
          onClick={previousArtwork}
          aria-label="Previous artwork"
        >
          ←
        </button>

        <Link
          href={`/gallery/${currentArtwork.collectionSlug}/${currentArtwork.slug}`}
          className="hero-carousel-artwork"
        >
          <Image
            src={currentArtwork.image}
            alt={`${currentArtwork.title} by Zacharo Karakonstanti`}
            fill
            priority={currentIndex === 0}
            sizes="(max-width: 650px) 100vw, 50vw"
          />
        </Link>

        <button
          type="button"
          className="hero-carousel-arrow hero-carousel-arrow-right"
          onClick={nextArtwork}
          aria-label="Next artwork"
        >
          →
        </button>

      </div>

      <div className="hero-carousel-info">

        <div>
          <Link
            href={`/gallery/${currentArtwork.collectionSlug}/${currentArtwork.slug}`}
            className="hero-carousel-title"
          >
            {currentArtwork.title}
          </Link>

          {currentCollection && (
            <Link
              href={`/gallery/${currentCollection.slug}`}
              className="hero-carousel-collection"
            >
              {currentCollection.title}
            </Link>
          )}
        </div>

        <span className="hero-carousel-counter">
          {String(currentIndex + 1).padStart(2, "0")}
          {" / "}
          {String(artworks.length).padStart(2, "0")}
        </span>

      </div>

    </section>
  );
}