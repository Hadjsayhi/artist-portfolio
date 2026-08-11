import Link from "next/link";
import HeroCarousel from "@/components/HeroCarousel";

export default function HomePage() {
  return (
    <main className="home">

      <section className="home-hero">

        <div className="home-hero-text">
          <p className="artist-type">
            Painter & Visual Artist
          </p>

          <h1>
            Zacharo
            <br />
            Karakonstanti
          </h1>

          <p className="hero-description">
            Contemporary painting and visual art.
          </p>

          <Link href="/gallery" className="works-link">
            Explore works →
          </Link>
        </div>

        <HeroCarousel />

      </section>

      <section className="home-about">
        <p>About the artist</p>

        <div>
          <h2>
            Zacharo Karakonstanti is a painter
            and visual artist based in Greece.
          </h2>

          <Link href="/about">
            Discover the artist →
          </Link>
        </div>
      </section>

    </main>
  );
}