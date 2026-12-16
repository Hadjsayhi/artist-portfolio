type Localized = { en: string; el: string };

type Artwork = {
  id: number;
  slug: string;
  title: string;
  image: string;
  collectionSlug: string;
  year?: string;
  dimensions?: string;
  materials?: Localized;
  technique?: Localized;
  description?: Localized;
  availability?: "available" | "sold" | "private";
  etsy?: string;
  saatchi?: string;
};

export const artworks: Artwork[] = [
  {
    id: 1,
    slug: "black-socks",
    title: "Black Socks",
    image: "/artworks/black socks - sweet home.jpg",
    collectionSlug: "sweet-home",
  },
  {
    id: 2,
    slug: "hold-me-tight",
    title: "Hold Me Tight",
    image: "/artworks/hold me tight - sweet home.jpg",
    collectionSlug: "sweet-home",
  },
  {
    id: 3,
    slug: "it-is-too-late-now",
    title: "It Is Too Late Now",
    image: "/artworks/it is too late now - sweet home.jpg",
    collectionSlug: "sweet-home",
  },
  {
    id: 4,
    slug: "late-afternoon",
    title: "Late Afternoon",
    image: "/artworks/late afternoon - sweet home.jpg",
    collectionSlug: "sweet-home",
  },
  {
    id: 5,
    slug: "looking-at-the-mirror",
    title: "Looking at the Mirror",
    image: "/artworks/looking at the mirror - sweet home.jpg",
    collectionSlug: "sweet-home",
  },
  {
    id: 6,
    slug: "sweet-home",
    title: "Sweet Home",
    image: "/artworks/sweet home.jpg",
    collectionSlug: "sweet-home",
  },
  {
    id: 7,
    slug: "together",
    title: "Together",
    image: "/artworks/together-sweet-home.jpg",
    collectionSlug: "sweet-home",
  },
  {
    id: 8,
    slug: "the-phonecall",
    title: "The Phonecall",
    image: "/artworks/the phonecall-sweet home.jpg",
    collectionSlug: "sweet-home",
  },
  {
    id: 9,
    slug: "swimmers",
    title: "Swimmers",
    image: "/artworks/swimmers-echoes of summer.jpg",
    collectionSlug: "echoes-of-summer",
  },
  {
    id: 10,
    slug: "swimming-pool-1",
    title: "Swimming Pool 1",
    image: "/artworks/swimming pool 1-echoes-of-summer.jpg",
    collectionSlug: "echoes-of-summer",
  },
  {
    id: 11,
    slug: "swimming-pool",
    title: "Swimming Pool",
    image: "/artworks/swimming pool-echoes-of-summer.jpg",
    collectionSlug: "echoes-of-summer",
  },
  {
    id: 12,
    slug: "swimming-pool-2",
    title: "Swimming Pool 2",
    image: "/artworks/swimming pool2-echoes-of-summer.jpg",
    collectionSlug: "echoes-of-summer",
  },
  {
    id: 13,
    slug: "swimming-pool-3",
    title: "Swimming Pool 3",
    image: "/artworks/swimming pool3-echoes-of-summer.jpg",
    collectionSlug: "echoes-of-summer",
  },
  {
    id: 14,
    slug: "the-night-i-lost-you",
    title: "The Night I Lost You",
    image: "/artworks/the night i lost you-echoes-of-summer.jpg",
    collectionSlug: "echoes-of-summer",
  },
  {
    id: 15,
    slug: "still-life-3",
    title: "Still Life 3",
    image: "/artworks/still-life3-still-life.jpg",
    collectionSlug: "still-life",
  },
  {
    id: 16,
    slug: "still-life-4",
    title: "Still Life 4",
    image: "/artworks/still-life4-still-life.jpg",
    collectionSlug: "still-life",
  },
  {
    id: 17,
    slug: "a-man-and-a-swan",
    title: "A Man and a Swan",
    image: "/artworks/a-man-and-a-swan-diafora.jpg",
    collectionSlug: "diafora",
  },
  {
    id: 18,
    slug: "night-patrol",
    title: "Night Patrol",
    image: "/artworks/night-patrol-diafora.jpg",
    collectionSlug: "diafora",
  },
  {
    id: 19,
    slug: "true-self",
    title: "True Self",
    image: "/artworks/true-self-diafora.jpg",
    collectionSlug: "diafora",
  },
  {
    id: 20,
    slug: "watermelon",
    title: "Watermelon",
    image: "/artworks/watermelon-diafora.jpg",
    collectionSlug: "diafora",
  },
  {
    id: 21,
    slug: "the-kiss",
    title: "The Kiss",
    image: "/artworks/The-kiss-The-kiss.jpg",
    collectionSlug: "the-kiss",
  },
];