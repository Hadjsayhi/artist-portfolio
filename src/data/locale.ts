export type Locale = "en" | "el";

export function pageHref(locale: Locale, path: string) {
  return locale === "el" ? (path === "/" ? "/el" : `/el${path}`) : path;
}

export const labels = {
  en: {
    firstName: "Zacharo", lastName: "Karakonstanti", name: "Zacharo Karakonstanti",
    role: "Painter & Visual Artist", works: "Works", about: "About", contact: "Contact",
    mainNav: "Main navigation", collections: "Selected Collections",
    collection: "Collection", artwork: "Artwork", allCollections: "All Collections",
    previousCollection: "Previous collection", nextCollection: "Next collection",
    previousArtwork: "Previous artwork", nextArtwork: "Next artwork",
    play: "Play slideshow", pause: "Pause slideshow",
    aboutArtist: "About the artist", discoverArtist: "Discover the artist",
    exploreWorks: "Explore works", heroDescription: "Contemporary painting and visual art.",
    profile: "Zacharo Karakonstanti is a painter and visual artist based in Greece.",
    siteDescription: "Official portfolio of Zacharo Karakonstanti, a painter and visual artist based in Greece.",
    contactHeading: "Get in touch.",
    contactIntro: "For enquiries about available works, exhibitions, collaborations or commissions, please get in touch.",
    expandArtwork: "View artwork full screen", close: "Close",
    askArtwork: "Enquire about this work",
    notFound: "Page not found",
  },
  el: {
    firstName: "Ζαχαρούλα", lastName: "Καρακωνσταντή", name: "Ζαχαρούλα Καρακωνσταντή",
    role: "Ζωγράφος και εικαστικός", works: "Έργα", about: "Βιογραφικό", contact: "Επικοινωνία",
    mainNav: "Κεντρική πλοήγηση", collections: "Επιλεγμένες συλλογές",
    collection: "Συλλογή", artwork: "Έργο", allCollections: "Όλες οι συλλογές",
    previousCollection: "Προηγούμενη συλλογή", nextCollection: "Επόμενη συλλογή",
    previousArtwork: "Προηγούμενο έργο", nextArtwork: "Επόμενο έργο",
    play: "Έναρξη προβολής", pause: "Παύση προβολής",
    aboutArtist: "Η καλλιτέχνιδα", discoverArtist: "Γνώρισε την καλλιτέχνιδα",
    exploreWorks: "Δες τα έργα", heroDescription: "Σύγχρονη ζωγραφική και εικαστική τέχνη.",
    profile: "Η Ζαχαρούλα Καρακωνσταντή είναι ζωγράφος και εικαστικός με έδρα την Ελλάδα.",
    siteDescription: "Επίσημο portfolio της Ζαχαρούλας Καρακωνσταντή, ζωγράφου και εικαστικού με έδρα την Ελλάδα.",
    contactHeading: "Επικοινωνία",
    contactIntro: "Για πληροφορίες σχετικά με διαθέσιμα έργα, εκθέσεις, συνεργασίες ή αναθέσεις, επικοινώνησε μαζί μου.",
    expandArtwork: "Προβολή έργου σε πλήρη οθόνη", close: "Κλείσιμο",
    askArtwork: "Ρώτησε για το έργο",
    notFound: "Η σελίδα δεν βρέθηκε",
  },
} as const;

export function workCount(locale: Locale, count: number) {
  return `${count} ${locale === "el" ? (count === 1 ? "έργο" : "έργα") : (count === 1 ? "work" : "works")}`;
}
