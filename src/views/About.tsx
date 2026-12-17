import Image from "next/image";
import Link from "next/link";
import { artworks } from "@/data/artworks";
import { portfolioImage } from "@/components/portfolio-image";
import { labels, pageHref, type Locale } from "@/data/locale";

type Pair = readonly [en: string, el: string];
type Entry = { year: string; title: string | Pair; details: Pair[] };
const education: Entry = {
  year: "2018–2023",
  title: ["Integrated Master in Fine and Applied Arts", "Ενιαίος και αδιάσπαστος τίτλος μεταπτυχιακού επιπέδου στις Καλές και Εφαρμοσμένες Τέχνες"],
  details: [
    ["University of Western Macedonia, Greece", "Πανεπιστήμιο Δυτικής Μακεδονίας, Ελλάδα"],
    ["Major: Painting · Minor: Wearable Sculpture", "Κύρια κατεύθυνση: Ζωγραφική · Δευτερεύουσα: Φορετή Γλυπτική"],
  ],
};
const solo: Entry[] = [
  { year: "2024", title: "Sweet Home", details: [["Olon Gallery · Giannitsa, Greece", "Olon Gallery · Γιαννιτσά, Ελλάδα"]] },
  { year: "2023", title: "Light As...", details: [["Cultural Building of S. Olga · Florina, Greece", "Πολιτιστικό κτίριο S. Olga · Φλώρινα, Ελλάδα"], ["Multimedia Installation", "Εγκατάσταση πολυμέσων"]] },
  { year: "2018", title: "Shapes", details: [["Municipality Hall of Giannitsa, Greece", "Δημαρχείο Γιαννιτσών, Ελλάδα"], ["Painting Installation", "Ζωγραφική εγκατάσταση"]] },
];
const projects: Entry[] = [
  { year: "2022", title: ["Collective Project for Social Services Office", "Συλλογικό έργο για την Κοινωνική Υπηρεσία"], details: [["Municipality of Florina, Greece", "Δήμος Φλώρινας, Ελλάδα"]] },
  { year: "2021", title: "Soul in the Neck: Two Small Seas", details: [["Artists Home Station · University of Western Macedonia", "Artists Home Station · Πανεπιστήμιο Δυτικής Μακεδονίας"], ["Prespa, Florina, Greece", "Πρέσπα, Φλώρινα, Ελλάδα"]] },
];
const group: Entry[] = [
  { year: "2023", title: "Czech and Greek Heroes", details: [["Michael Cacoyannis Foundation · Athens, Greece", "Ίδρυμα Μιχάλης Κακογιάννης · Αθήνα, Ελλάδα"]] },
  { year: "2023", title: "The Fragment of Chaos", details: [["With the art collective Dipola", "Με την εικαστική ομάδα Dipola"], ["Romantso Gallery Space · Athens, Greece", "Romantso Gallery Space · Αθήνα, Ελλάδα"]] },
  { year: "2022", title: "Internal Womb", details: [["With the art collective Dipola", "Με την εικαστική ομάδα Dipola"], ["Digenakis Winery · Heraklion, Greece", "Οινοποιείο Διγενάκη · Ηράκλειο, Ελλάδα"]] },
  { year: "2021", title: "HURTOFF_HURTON", details: [["Homage to Joseph Beuys · 7 Roots 7 Actions", "Αφιέρωμα στον Joseph Beuys · 7 Roots 7 Actions"], ["MOMus Experimental Center for the Arts · Thessaloniki, Greece", "MOMus Πειραματικό Κέντρο Τεχνών · Θεσσαλονίκη, Ελλάδα"]] },
  { year: "2021", title: "Cov-Art Project", details: [["Copelouzos Family Art Museum · Athens, Greece", "Μουσείο Τέχνης Οικογένειας Κοπελούζου · Αθήνα, Ελλάδα"]] },
  { year: "2021", title: "Who Is Making the Train", details: [["Collaboratory Project", "Συνεργατικό έργο"], ["Train Station of Messonisi · Florina, Greece", "Σιδηροδρομικός σταθμός Μεσονησίου · Φλώρινα, Ελλάδα"]] },
  { year: "2019", title: "Deep Winter", details: [["Museum of Modern Art · Florina, Greece", "Μουσείο Μοντέρνας Τέχνης · Φλώρινα, Ελλάδα"]] },
  { year: "2019", title: "Small Works", details: [["Gallery Epsilon · Loutraki, Corinth, Greece", "Gallery Epsilon · Λουτράκι, Κορινθία, Ελλάδα"]] },
];
const recognition: Entry = {
  year: "2023", title: ["Special Art Collective Award", "Ειδικό βραβείο εικαστικής ομάδας"],
  details: [["NOT PARASITE · Osten Biennale", "NOT PARASITE · Osten Biennale"], ["Skopje, North Macedonia", "Σκόπια, Βόρεια Μακεδονία"]],
};
const biography: Pair[] = [
  ["Zacharo Karakonstanti is an artist based in Greece and an official member of the Chamber of Fine Arts of Greece.", "Η Ζαχαρούλα Καρακωνσταντή είναι εικαστικός με έδρα την Ελλάδα και μέλος του Επιμελητηρίου Εικαστικών Τεχνών Ελλάδος."],
  ["Her work explores forms, shapes and figures. At times she focuses on the human figure, while in other works she turns toward nature: green landscapes, the sea, flowers and color.", "Η δουλειά της εξερευνά μορφές, σχήματα και φιγούρες. Άλλοτε εστιάζει στην ανθρώπινη μορφή κι άλλοτε στρέφεται στη φύση: στα πράσινα τοπία, τη θάλασσα, τα λουλούδια και το χρώμα."],
  ["She has participated in exhibitions in Europe since 2017, and her works belong to public and private collections in Greece and abroad.", "Από το 2017 συμμετέχει σε εκθέσεις στην Ευρώπη. Έργα της βρίσκονται σε δημόσιες και ιδιωτικές συλλογές στην Ελλάδα και στο εξωτερικό."],
];
const aboutArtwork = artworks.find(artwork => artwork.slug === "late-afternoon");

function AboutEntry({ entry, locale }: { entry: Entry; locale: Locale }) {
  const idx = locale === "el" ? 1 : 0;
  return (
    <div className="about-entry">
      <span>{entry.year}</span>
      <div>
        <h4 lang={typeof entry.title === "string" ? "en" : undefined}>
          {typeof entry.title === "string" ? entry.title : entry.title[idx]}
        </h4>
        {entry.details.map((detail) => <p key={detail[0]}>{detail[idx]}</p>)}
      </div>
    </div>
  );
}

export default function About({ locale }: { locale: Locale }) {
  const idx = locale === "el" ? 1 : 0;
  const t = labels[locale];
  const exhibitionGroups = [
    { label: ["Solo Exhibitions", "Ατομικές εκθέσεις"], entries: solo },
    { label: ["Collective Projects & Residencies", "Συλλογικά έργα και φιλοξενίες καλλιτεχνών"], entries: projects },
    { label: ["Group Exhibitions", "Ομαδικές εκθέσεις"], entries: group },
  ];
  return (
    <main id="content" className="about-page film-about">
      <section className="about-spread" aria-labelledby="about-title">
        <div className="about-story">
          <p className="about-label">{t.aboutArtist}</p>
          <h1 id="about-title">{t.firstName}<br />{t.lastName}</h1>
          <div className="about-text">
            {biography.map(paragraph => <p key={paragraph[0]}>{paragraph[idx]}</p>)}
          </div>
          <Link href={pageHref(locale, "/contact")} className="about-contact">{t.contact}</Link>
        </div>
        {aboutArtwork && (
          <figure className="about-feature">
            <Link href={pageHref(locale, `/gallery/${aboutArtwork.collectionSlug}/${aboutArtwork.slug}`)} className="about-image" aria-label={aboutArtwork.title}>
              <Image src={portfolioImage(aboutArtwork.image)} alt="" fill sizes="(max-width: 800px) 100vw, 45vw" />
            </Link>
            <figcaption>{aboutArtwork.title}</figcaption>
          </figure>
        )}
      </section>

      <details className="artist-cv">
        <summary>{locale === "el" ? "Σπουδές, εκθέσεις και διακρίσεις" : "Education, exhibitions and recognition"}</summary>
        <section className="about-section">
          <h2 className="section-label">{locale === "el" ? "Σπουδές" : "Education"}</h2>
          <AboutEntry entry={education} locale={locale} />
        </section>
        <section className="about-section">
          <h2 className="section-label">{locale === "el" ? "Εκθέσεις" : "Exhibitions"}</h2>
          {exhibitionGroups.map(({ label, entries }) => (
            <div key={label[0]}>
              <h3 className="about-subtitle">{label[idx]}</h3>
              {entries.map(entry => <AboutEntry key={String(entry.title)} entry={entry} locale={locale} />)}
            </div>
          ))}
        </section>
        <section className="about-section">
          <h2 className="section-label">{locale === "el" ? "Διακρίσεις" : "Recognition"}</h2>
          <AboutEntry entry={recognition} locale={locale} />
        </section>
      </details>
    </main>
  );
}
