export type EditorialImage = {
  src: string;
  alt: string;
  credit: string;
  source: string;
};

export const editorialImages = {
  hero: {
    src: "https://images.unsplash.com/photo-1764140608148-80e010804af8?auto=format&fit=crop&w=2400&q=88",
    alt: "High-altitude aerial view of Nepal's Himalayan peaks at sunrise, photographed from a helicopter",
    credit: "Yves Alarie",
    source: "https://unsplash.com/photos/snow-capped-mountains-rise-above-clouds-at-sunrise-62qybFmz4p0",
  },
  helicopterFlight: {
    src: "https://images.unsplash.com/photo-1691235832505-957a33c89d51?auto=format&fit=crop&w=2000&q=85",
    alt: "Helicopter flying above a snow-covered Himalayan mountain near Tilicho Lake, Nepal",
    credit: "Kabi Acharya",
    source: "https://unsplash.com/photos/a-helicopter-flying-over-a-snow-covered-mountain-MLs3dnLo23w",
  },
  mountainAerial: {
    src: "https://images.unsplash.com/photo-1704870872999-4e3eda2f756b?auto=format&fit=crop&w=2000&q=85",
    alt: "Aerial view of Himalayan peaks from a flight over Nepal",
    credit: "Dhruvin Pandya",
    source: "https://unsplash.com/photos/a-view-of-a-mountain-range-from-an-airplane-ztS-QG0ibHk",
  },
  helicopterOnMountain: {
    src: "https://images.unsplash.com/photo-1794650140644-39e74c74711f?auto=format&fit=crop&w=2000&q=85",
    alt: "Yellow helicopter parked on a rocky mountain slope with snow-capped peaks in Nepal",
    credit: "Harsh Khandelwal",
    source: "https://unsplash.com/photos/yellow-helicopter-on-rocky-mountain-slope-CzKLwZyxAE4",
  },
  annapurnaAerial: {
    src: "https://images.unsplash.com/photo-1724259971787-70f8c0203b44?auto=format&fit=crop&w=2000&q=85",
    alt: "Aerial view of forested mountain terrain in the Annapurna region of Nepal",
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
    slug: "everest-base-camp",
    name: "Everest Base Camp",
    region: "Khumbu",
    category: "Destination guide",
    summary: "Explore the Khumbu landscape, the Everest Base Camp area, and the practical questions travellers should understand before contacting an operator.",
    image: editorialImages.hero,
    articleUrl: "https://nepalheliservices.com/blog/everest-base-camp-helicopter-tour-guide",
  },
  {
    slug: "rolwaling",
    name: "Rolwaling Valley",
    region: "Eastern-central Himalaya",
    category: "Destination guide",
    summary: "Discover the remote Rolwaling region through the destination coverage and travel information published by Nepal Heli Services.",
    image: editorialImages.mountainAerial,
  },
  {
    slug: "makalu",
    name: "Makalu Region",
    region: "Eastern Nepal",
    category: "Destination guide",
    summary: "Explore editorial coverage of the Makalu region and the practical context surrounding Himalayan aviation travel.",
    image: editorialImages.helicopterFlight,
  },
  {
    slug: "annapurna-base-camp",
    name: "Annapurna Base Camp",
    region: "Annapurna",
    category: "Destination guide",
    summary: "Explore the Annapurna landscape and related helicopter-travel guides. Images are editorial illustrations, not route confirmation.",
    image: editorialImages.annapurnaAerial,
  },
  {
    slug: "langtang-valley",
    name: "Langtang Valley",
    region: "Langtang",
    category: "Destination guide",
    summary: "Read about the Langtang landscape, travel considerations, and related helicopter-tour information.",
    image: editorialImages.mountainAerial,
  },
  {
    slug: "gosaikunda",
    name: "Gosaikunda",
    region: "Langtang region",
    category: "Pilgrimage guide",
    summary: "Explore published information about Gosaikunda and its place in Nepal's Himalayan pilgrimage travel.",
    image: editorialImages.helicopterOnMountain,
  },
  {
    slug: "muktinath",
    name: "Muktinath",
    region: "Mustang",
    category: "Pilgrimage guide",
    summary: "Discover the Muktinath pilgrimage topic and practical information to review with the relevant travel company.",
    image: editorialImages.mountainAerial,
  },
  {
    slug: "gokyo-lakes",
    name: "Gokyo Lakes",
    region: "Khumbu",
    category: "Destination guide",
    summary: "Explore the Gokyo Lakes landscape and related heli-trekking articles in the Nepal Heli Services guide library.",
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
  { slug: "destinations", title: "Destinations", eyebrow: "Explore Nepal", description: "Regional guides and destination stories from the Himalayas.", icon: "mountain", href: "/destinations" },
  { slug: "travel-guide", title: "Travel guides", eyebrow: "Plan with context", description: "Seasonality, preparation, itinerary planning, and practical travel context.", icon: "book", href: "/guides#travel" },
  { slug: "cost-guide", title: "Cost guides", eyebrow: "Understand the numbers", description: "Learn what can influence helicopter-tour pricing and what to ask when comparing quotations.", icon: "wallet", href: "/guides#cost" },
  { slug: "safety-regulations", title: "Safety & regulations", eyebrow: "Know before you go", description: "Read general information about weather, passenger preparation, and regulatory questions.", icon: "shield", href: "/guides#safety" },
  { slug: "pilgrimage-tours", title: "Pilgrimage tours", eyebrow: "Sacred landscapes", description: "Editorial coverage of Himalayan pilgrimage destinations and travel traditions.", icon: "pilgrimage", href: "/guides#pilgrimage" },
  { slug: "heli-trekking", title: "Heli trekking", eyebrow: "Walk further, plan smarter", description: "Guides about trek-and-fly ideas, mountain logistics, and helicopter-supported journeys.", icon: "trek", href: "/guides#heli-trekking" },
  { slug: "companies-operators", title: "Companies & operators", eyebrow: "Explore the directory", description: "Find neutral directory information and contact companies directly for current services.", icon: "directory", href: "/companies" },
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
    title: "Nepal Helicopter Tours 2027: Best Seasons, Weather and Upcoming Booking Dates",
    category: "News & Updates",
    published: "18 Nov 2026",
    excerpt: "A seasonal overview for travellers researching helicopter journeys in Nepal, with weather and planning context.",
    href: "https://nepalheliservices.com/blog/nepal-helicopter-tour-booking",
    image: editorialImages.hero,
    readTime: "17 min read",
  },
  {
    title: "David Warner's Helicopter Ride in Nepal: A Journey to Everest Views",
    category: "News & Updates",
    published: "18 Nov 2026",
    excerpt: "A recent story connecting a public figure's Nepal visit with the country's mountain-flight appeal.",
    href: "https://nepalheliservices.com/blog/david-warner-helicopter-ride-in-nepal",
    image: editorialImages.helicopterFlight,
    readTime: "Story",
  },
  {
    title: "Best Time for Helicopter Tours in Nepal: Month-by-Month",
    category: "Travel Guide",
    published: "05 Sep 2026",
    excerpt: "A month-by-month introduction to Himalayan seasonality and the questions travellers should discuss with an operator.",
    href: "https://nepalheliservices.com/blog/best-time-for-helicopter-tours-nepal",
    image: editorialImages.mountainAerial,
    readTime: "3 min read",
  },
  {
    title: "Everest Helicopter Tour Cost 2026: The Full Price Breakdown",
    category: "Cost Guide",
    published: "05 Sep 2026",
    excerpt: "An editorial explanation of the factors that can influence helicopter-tour quotations and inclusions.",
    href: "https://nepalheliservices.com/blog/everest-helicopter-tour-cost-2026",
    image: editorialImages.helicopterOnMountain,
    readTime: "3 min read",
  },
  {
    title: "Everest Base Camp Helicopter Tour: The Complete Guide",
    category: "Destinations",
    published: "05 Sep 2026",
    excerpt: "A destination guide to the Everest region and the practical details readers should understand.",
    href: "https://nepalheliservices.com/blog/everest-base-camp-helicopter-tour-guide",
    image: editorialImages.hero,
    readTime: "Guide",
  },
];

export const platformFacts = {
  description: "Nepal Heli Services is an independent information and discovery platform covering helicopter travel, destinations, operators, travel news, and practical guides across Nepal.",
  email: "info@nepalheliservices.com",
  location: "Kathmandu, Nepal",
  mainSite: "https://nepalheliservices.com",
  directoryUrl: "https://nepalheliservices.com/companies",
  faqUrl: "https://nepalheliservices.com/frequently-asked-question",
};
