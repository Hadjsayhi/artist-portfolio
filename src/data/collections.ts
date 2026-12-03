type Collection = {
  id: number;
  slug: string;
  title: string;
  cover: string;
  description: string;
  descriptionEl?: string;
};

export const collections: Collection[] = [
  {
    id: 1,
    slug: "sweet-home",
    title: "Sweet Home",
    cover: "/artworks/hold me tight - sweet home.jpg",
    description: "Sweet Home looks at what can happen behind closed doors: tension and solitude sit alongside the need to belong and care for one another. Color and light move between recognizable domestic scenes and abstraction, leaving room for both unease and hope.",
    descriptionEl: "Το Sweet Home κοιτάζει τι μπορεί να συμβαίνει πίσω από κλειστές πόρτες: η ένταση και η μοναξιά συνυπάρχουν με την ανάγκη να ανήκουμε και να φροντίζουμε ο ένας τον άλλο. Το χρώμα και το φως κινούνται ανάμεσα σε αναγνωρίσιμες σκηνές του σπιτιού και την αφαίρεση, αφήνοντας χώρο τόσο για την ανησυχία όσο και για την ελπίδα.",
  },

  {
    id: 2,
    slug: "echoes-of-summer",
    title: "Echoes of Summer",
    cover: "/artworks/swimming pool3-echoes-of-summer.jpg",
    description: "",
  },

  {
    id: 3,
    slug: "still-life",
    title: "Still Life",
    cover: "/artworks/still-life3-still-life.jpg",
    description: "",
  },

  {
    id: 4,
    slug: "diafora",
    title: "Diafora",
    cover: "/artworks/a-man-and-a-swan-diafora.jpg",
    description: "",
  },

  {
    id: 5,
    slug: "the-kiss",
    title: "The Kiss",
    cover: "/artworks/The-kiss-The-kiss.jpg",
    description: "",
  },
];