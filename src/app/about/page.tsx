import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Zacharo Karakonstanti, her artistic practice, education, exhibitions and recognition.",
};

export default function AboutPage() {
  return (
    <main className="about-page">

      <header className="about-header">
        <p className="about-label">About the Artist</p>

        <h1>Zacharo Karakonstanti</h1>

        <p className="about-location">
          Painter & Visual Artist — Greece
        </p>
      </header>

      <nav className="about-nav">
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#exhibitions">Exhibitions</a>
        <a href="#recognition">Recognition</a>
      </nav>

      <section id="about" className="about-section">
        <p className="section-label">About</p>

        <div className="about-text">
          <p>
            Zacharo Karakonstanti is an artist based in Greece and an
            official member of the Chamber of Fine Arts of Greece.
          </p>

          <p>
            Her work explores forms, shapes and figures. At times she
            focuses on the human figure, while in other works she turns
            toward nature — green landscapes, the sea, flowers and color.
          </p>

          <p>
            Her practice is free from strict standardization and moves
            between painting, installation and visual experimentation.
          </p>

          <p>
            She has participated in exhibitions in Europe since 2017,
            and her works belong to public and private collections in
            Greece and abroad.
          </p>

          <p className="artist-statement">
            “Art is a journey toward light, filled with color, dreams,
            expectation and intense emotion.”
          </p>
        </div>
      </section>

      <section id="education" className="about-section">
        <p className="section-label">Education</p>

        <div className="about-entry">
          <span>2018 — 2023</span>

          <div>
            <h2>Integrated Master in Fine and Applied Arts</h2>
            <p>University of Western Macedonia, Greece</p>
            <p>Major: Painting — Minor: Wearable Sculpture</p>
          </div>
        </div>
      </section>

      <section id="exhibitions" className="about-section">
        <p className="section-label">Exhibitions</p>

        <h2 className="about-subtitle">Solo Exhibitions</h2>

        <div className="about-entry">
          <span>2024</span>
          <div>
            <h2>Sweet Home</h2>
            <p>Ion Gallery — Giannitsa, Greece</p>
          </div>
        </div>

        <div className="about-entry">
          <span>2023</span>
          <div>
            <h2>Light As...</h2>
            <p>Cultural Building of S. Olga — Florina, Greece</p>
            <p>Multimedia Installation</p>
          </div>
        </div>

        <div className="about-entry">
          <span>2018</span>
          <div>
            <h2>Shapes</h2>
            <p>Municipality Hall of Giannitsa, Greece</p>
            <p>Painting Installation</p>
          </div>
        </div>
        <h2 className="about-subtitle exhibitions-subtitle">
  Collective Projects & Residencies
</h2>

<div className="about-entry">
  <span>2022</span>
  <div>
    <h2>Collective Project for Social Services Office</h2>
    <p>Municipality of Florina, Greece</p>
  </div>
</div>

<div className="about-entry">
  <span>2021</span>
  <div>
    <h2>Soul in the Neck: Two Small Seas</h2>
    <p>Artists Home Station — University of Western Macedonia</p>
    <p>Prespa, Florina, Greece</p>
  </div>
</div>

<h2 className="about-subtitle exhibitions-subtitle">
  Group Exhibitions
</h2>

<div className="about-entry">
  <span>2023</span>
  <div>
    <h2>Czech and Greek Heroes</h2>
    <p>Michael Cacoyannis Foundation — Athens, Greece</p>
  </div>
</div>

<div className="about-entry">
  <span>2023</span>
  <div>
    <h2>The Fragment of Chaos</h2>
    <p>With the art collective Dipola</p>
    <p>Romantso Gallery Space — Athens, Greece</p>
  </div>
</div>

<div className="about-entry">
  <span>2022</span>
  <div>
    <h2>Internal Womb</h2>
    <p>With the art collective Dipola</p>
    <p>Digenakis Winery — Heraklion, Greece</p>
  </div>
</div>

<div className="about-entry">
  <span>2021</span>
  <div>
    <h2>HURTOFF_HURTON</h2>
    <p>Homage to Joseph Beuys — 7 Roots 7 Actions</p>
    <p>MOMus Experimental Center for the Arts — Thessaloniki, Greece</p>
  </div>
</div>

<div className="about-entry">
  <span>2021</span>
  <div>
    <h2>Cov-Art Project</h2>
    <p>Copelouzos Family Art Museum — Athens, Greece</p>
  </div>
</div>

<div className="about-entry">
  <span>2021</span>
  <div>
    <h2>Who Is Making the Train</h2>
    <p>Collaboratory Project</p>
    <p>Train Station of Messonisi — Florina, Greece</p>
  </div>
</div>

<div className="about-entry">
  <span>2019</span>
  <div>
    <h2>Deep Winter</h2>
    <p>Museum of Modern Art — Florina, Greece</p>
  </div>
</div>

<div className="about-entry">
  <span>2019</span>
  <div>
    <h2>Small Works</h2>
    <p>Gallery Epsilon — Loutraki, Corinth, Greece</p>
  </div>
</div>
      </section>

      <section id="recognition" className="about-section">
        <p className="section-label">Recognition</p>

        <div className="about-entry">
          <span>2023</span>

          <div>
            <h2>Special Art Collective Award</h2>
            <p>NOT PARASITE — Osten Biennale</p>
            <p>Skopje, North Macedonia</p>
          </div>
        </div>
      </section>

    </main>
  );
}
