import Link from "next/link";

export default function Navbar() {
  return (
    <header className="site-header">
      <Link href="/" className="artist-name">
        Zacharo Karakonstanti
      </Link>

      <nav className="main-nav">
        <Link href="/gallery">Works</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}