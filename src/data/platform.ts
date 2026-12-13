export type EditorialImage = {
  src: string;
  alt: string;
  credit: string;
  source: string;
};

export const editorialImages = {
  hero: {
    src: "https://images.unsplash.com/photo-1764140608148-80e010804af8?auto=format&fit=crop&w=2400&q=88",
    alt: "A wide Himalayan mountain range lit by early morning light",
    credit: "Yves Alarie",
    source: "https://unsplash.com/photos/snow-capped-mountains-rise-above-clouds-at-sunrise-62qybFmz4p0",
  },
  pokhara: {
    src: "https://images.unsplash.com/photo-1729942500273-da9f330a51a9?auto=format&fit=crop&w=1800&q=85",
    alt: "A quiet boat on Phewa Lake with green hills and mountains beyond",
    credit: "Adil Murshed",
    source: "https://unsplash.com/photos/a-boat-is-sitting-on-the-shore-of-a-lake-XzOkwCWAV6U",
  },
  kathmandu: {
    src: "https://images.unsplash.com/photo-1618851142562-ff30d09313a9?auto=format&fit=crop&w=1800&q=85",
    alt: "Historic temples and architecture at Kathmandu Durbar Square",
    credit: "Image source to be rechecked before production",
    source: "https://images.unsplash.com/photo-1618851142562-ff30d09313a9",
  },
  chitwan: {
    src: "https://images.unsplash.com/photo-1751931817996-368c9ee352ee?auto=format&fit=crop&w=1800&q=85",
    alt: "A one-horned rhinoceros in a forested safari landscape",
    credit: "Unsplash contributor",
    source: "https://unsplash.com/photos/rhino-and-jeep-on-a-forest-road-J0yySgR8Kok",
  },
  helicopterFlight: {
    src: "https://images.unsplash.com/photo-1691235832505-957a33c89d51?auto=format&fit=crop&w=2000&q=85",
    alt: "A helicopter flying above a snow-covered Himalayan mountain",
    credit: "Kabi Acharya",
    source: "https://unsplash.com/photos/a-helicopter-flying-over-a-snow-covered-mountain-MLs3dnLo23w",
  },
  mountainAerial: {
    src: "https://images.unsplash.com/photo-1704870872999-4e3eda2f756b?auto=format&fit=crop&w=2000&q=85",
    alt: "Aerial view across a Himalayan mountain range",
    credit: "Dhruvin Pandya",
    source: "https://unsplash.com/photos/a-view-of-a-mountain-range-from-an-airplane-ztS-QG0ibHk",
  },
  helicopterOnMountain: {
    src: "https://images.unsplash.com/photo-1794650140644-39e74c74711f?auto=format&fit=crop&w=2000&q=85",
    alt: "A helicopter photographed on a rocky mountain slope",
    credit: "Harsh Khandelwal",
    source: "https://unsplash.com/photos/yellow-helicopter-on-rocky-mountain-slope-CzKLwZyxAE4",
  },
  annapurnaAerial: {
    src: "https://images.unsplash.com/photo-1724259971787-70f8c0203b44?auto=format&fit=crop&w=2000&q=85",
    alt: "Aerial view of green mountain terrain in Nepal",
    credit: "Kiran Awale",
    source: "https://unsplash.com/photos/an-aerial-view-of-a-plane-flying-over-a-forest-zinanfBKr-g",
  },
} satisfies Record<string, EditorialImage>;

export type Destination = {
  slug: string;
  name: string;
  region: string;
  category: string;
  summary: string;
  image: EditorialImage;
  articleUrl?: string;
};

export const destinations: Destination[] = [
  {
    slug: "kathmandu",
    name: "Kathmandu Valley",
    region: "Central Nepal",
    category: "Culture & heritage",
    summary: "Explore historic squares, living traditions, architecture, and the energy of Nepal's capital region.",
    image: editorialImages.kathmandu,
  },
  {
    slug: "pokhara",
    name: "Pokhara",
    region: "Gandaki Province",
    category: "Lakes & mountains",
    summary: "A lakeside city framed by Himalayan views, with room for relaxed stays and outdoor experiences.",
    image: editorialImages.pokhara,
  },
  {
    slug: "chitwan",
    name: "Chitwan",
    region: "Southern Nepal",
    category: "Wildlife & nature",
    summary: "Discover the lowland landscapes, forests, rivers, and wildlife experiences of southern Nepal.",
    image: editorialImages.chitwan,
  },
  {
    slug: "everest-region",
    name: "Everest Region",
    region: "Khumbu, eastern Nepal",
    category: "Trekking & adventure",
    summary: "Explore iconic Himalayan scenery, Sherpa communities, and trekking experiences in the Khumbu.",
    image: editorialImages.hero,
  },
  {
    slug: "annapurna-region",
    name: "Annapurna Region",
    region: "Gandaki Province",
    category: "Trekking & adventure",
    summary: "From mountain trails to traditional villages, the Annapurna region offers varied journeys.",
    image: editorialImages.annapurnaAerial,
  },
  {
    slug: "langtang",
    name: "Langtang",
    region: "Northern Nepal",
    category: "Trekking & culture",
    summary: "A mountain region known for valley landscapes, local culture, and quieter trekking routes.",
    image: editorialImages.mountainAerial,
  },
  {
    slug: "muktinath",
    name: "Muktinath",
    region: "Mustang",
    category: "Culture & pilgrimage",
    summary: "Explore a significant Himalayan pilgrimage destination and the landscapes of Mustang.",
    image: editorialImages.helicopterOnMountain,
  },
  {
    slug: "gokyo-lakes",
    name: "Gokyo Lakes",
    region: "Khumbu",
    category: "Trekking & adventure",
    summary: "Discover the high-altitude lakes and mountain scenery of the Gokyo Valley.",
    image: editorialImages.hero,
  },
];

export type GuideCategory = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  icon: "mountain" | "book" | "wallet" | "shield" | "pilgrimage" | "trek" | "directory";
  href: string;
};

export const guideCategories: GuideCategory[] = [
  { slug: "nepal-tours", title: "Nepal tours", eyebrow: "Culture & discovery", description: "Explore thoughtfully paced journeys through Nepal's cities, heritage sites, lakes, and lowland landscapes.", icon: "mountain", href: "/packages?type=tour" },
  { slug: "trekking", title: "Trekking journeys", eyebrow: "Walk the Himalayas", description: "Compare trekking regions, trip lengths, and levels before choosing a route.", icon: "trek", href: "/packages?type=trek" },
  { slug: "wildlife", title: "Wildlife & nature", eyebrow: "Into the outdoors", description: "Find nature-focused experiences in Nepal's forests, rivers, and protected landscapes.", icon: "shield", href: "/destinations/chitwan" },
  { slug: "heritage", title: "Culture & heritage", eyebrow: "Stories & places", description: "Discover historic sites, architecture, festivals, and local traditions.", icon: "book", href: "/destinations/kathmandu" },
  { slug: "multi-stop", title: "Multi-stop holidays", eyebrow: "See more in one trip", description: "Combine destinations into a single itinerary with realistic travel time between stops.", icon: "wallet", href: "/packages" },
  { slug: "custom", title: "Tailor-made travel", eyebrow: "Your pace, your priorities", description: "Start with your interests and dates, then discuss a suitable itinerary with the travel team.", icon: "directory", href: "/contact" },
];

export type TravelPackage = {
  slug: string;
  title: string;
  duration: string;
  category: "Tour" | "Trekking" | "Helicopter experience";
  destination: string;
  grade?: string;
  summary: string;
  image: EditorialImage;
  featured?: boolean;
};

export const travelPackages: TravelPackage[] = [
  {
    slug: "nepal-pokhara-tour",
    title: "Nepal Pokhara Tour",
    duration: "6 days",
    category: "Tour",
    destination: "Kathmandu & Pokhara",
    summary: "A relaxed Nepal holiday focused on Pokhara's lakeside setting and Himalayan outlook.",
    image: editorialImages.pokhara,
    featured: true,
  },
  {
    slug: "kathmandu-pokhara-chitwan-tour",
    title: "Kathmandu, Pokhara & Chitwan",
    duration: "8 days",
    category: "Tour",
    destination: "Central & southern Nepal",
    summary: "A multi-stop introduction to Nepal combining heritage, lakeside scenery, and a lowland nature experience.",
    image: editorialImages.kathmandu,
    featured: true,
  },
  {
    slug: "kathmandu-short-break",
    title: "Kathmandu Short Break",
    duration: "4 days",
    category: "Tour",
    destination: "Kathmandu Valley",
    summary: "A compact city-based itinerary for travellers who want to explore Nepal's cultural heart.",
    image: editorialImages.kathmandu,
    featured: true,
  },
  {
    slug: "chitwan-wildlife-tour",
    title: "Chitwan Wildlife Tour",
    duration: "6 days",
    category: "Tour",
    destination: "Chitwan",
    summary: "A nature-focused holiday built around Chitwan's forest, river, and wildlife landscape.",
    image: editorialImages.chitwan,
    featured: true,
  },
  {
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Trek",
    duration: "15 days",
    category: "Trekking",
    destination: "Everest Region",
    grade: "Strenuous",
    summary: "A classic high-Himalayan trekking journey through the Khumbu region.",
    image: editorialImages.hero,
    featured: true,
  },
  {
    slug: "annapurna-base-camp-trek",
    title: "Annapurna Base Camp Trek",
    duration: "10 days",
    category: "Trekking",
    destination: "Annapurna Region",
    grade: "Moderate",
    summary: "A mountain trekking route into the Annapurna sanctuary and surrounding landscapes.",
    image: editorialImages.annapurnaAerial,
    featured: true,
  },
  {
    slug: "poon-hill-trek",
    title: "Poon Hill Trek",
    duration: "8 days",
    category: "Trekking",
    destination: "Annapurna Region",
    grade: "Easy",
    summary: "A shorter trekking option in the Annapurna foothills, known for broad mountain views.",
    image: editorialImages.pokhara,
  },
  {
    slug: "langtang-trek",
    title: "Langtang Trek",
    duration: "11 days",
    category: "Trekking",
    destination: "Langtang",
    grade: "Moderate",
    summary: "A journey through mountain villages and landscapes north of Kathmandu.",
    image: editorialImages.mountainAerial,
  },
  {
    slug: "manaslu-circuit-trek",
    title: "Manaslu Circuit Trek",
    duration: "15 days",
    category: "Trekking",
    destination: "Manaslu Region",
    grade: "Strenuous",
    summary: "A longer circuit through remote Himalayan terrain and traditional settlements.",
    image: editorialImages.hero,
  },
  {
    slug: "kanchenjunga-circuit-trek",
    title: "Kanchenjunga Circuit Trek",
    duration: "21 days",
    category: "Trekking",
    destination: "Eastern Nepal",
    grade: "Strenuous",
    summary: "A long, remote trekking journey in the far eastern Himalayas.",
    image: editorialImages.annapurnaAerial,
  },
  {
    slug: "kathmandu-nagarkot-tour",
    title: "Kathmandu & Nagarkot",
    duration: "5 days",
    category: "Tour",
    destination: "Kathmandu Valley",
    summary: "A short cultural escape combining Kathmandu Valley discovery with a hilltop stay near Nagarkot.",
    image: editorialImages.kathmandu,
  },
  {
    slug: "chitwan-jungle-safari",
    title: "Chitwan Jungle Safari",
    duration: "3 days",
    category: "Tour",
    destination: "Chitwan",
    summary: "A short nature-focused stay in Nepal's southern lowlands, with the final itinerary and activities confirmed for your dates.",
    image: editorialImages.chitwan,
  },
  {
    slug: "muktinath-tour",
    title: "Muktinath Tour",
    duration: "5 days",
    category: "Tour",
    destination: "Mustang",
    summary: "A multi-day journey to the Mustang region. Confirm the route, transport, accommodation, access conditions, and current arrangements before booking.",
    image: editorialImages.mountainAerial,
  },
  {
    slug: "kathmandu-city-tour",
    title: "Kathmandu City Tour",
    duration: "1 day",
    category: "Tour",
    destination: "Kathmandu Valley",
    summary: "A compact introduction to Kathmandu Valley heritage and culture, with the actual sightseeing order confirmed in the itinerary.",
    image: editorialImages.kathmandu,
  },
];

export type Article = {
  title: string;
  category: string;
  published: string;
  excerpt: string;
  href: string;
  image: EditorialImage;
  readTime: string;
};

export const featuredArticles: Article[] = [
  {
    title: "Discover the Best Treks in Nepal",
    category: "Trekking",
    published: "19 April 2024",
    excerpt: "An introduction to Nepal's trekking regions and the different kinds of journeys travellers can explore.",
    href: "https://galaxyworldtravels.com/blog/discover-the-best-treks-in-nepal-with-galaxy-world-travels-services",
    image: editorialImages.hero,
    readTime: "Travel article",
  },
  {
    title: "Uncover Nepal's Wild Heart on a Chitwan Jungle Safari",
    category: "Wildlife",
    published: "19 April 2024",
    excerpt: "A look at the forests, river landscapes, and wildlife experiences associated with Chitwan.",
    href: "https://galaxyworldtravels.com/blog/uncover-nepals-wild-heart-on-a-chitwan-jungle-safari",
    image: editorialImages.chitwan,
    readTime: "Travel article",
  },
  {
    title: "Explore Kathmandu, Pokhara & Chitwan",
    category: "Nepal tours",
    published: "18 March 2024",
    excerpt: "Ideas for combining heritage, lakeside scenery, and nature in one Nepal holiday.",
    href: "https://galaxyworldtravels.com/blog/explore-the-essence-of-nepal-7-nights-8-days-kathmandu-pokhara-chitwan-tour-package",
    image: editorialImages.pokhara,
    readTime: "Travel article",
  },
  {
    title: "Experience the Annapurna Base Camp Trek",
    category: "Trekking",
    published: "18 March 2024",
    excerpt: "An introduction to the Annapurna region and its mountain trekking landscapes.",
    href: "https://galaxyworldtravels.com/blog/experience-the-magic-of-the-annapurna-base-camp-trek",
    image: editorialImages.annapurnaAerial,
    readTime: "Travel article",
  },
];

export const platformFacts = {
  description: "Galaxy World Travels Services presents Nepal tours, trekking journeys, and selected travel experiences.",
  email: "",
  location: "Kathmandu, Nepal",
  mainSite: "https://galaxyworldtravels.com",
  directoryUrl: "",
  faqUrl: "",
};
