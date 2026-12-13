// Galaxy World Travels Services — data sourced from the published reference site
// (magical.nepalheliservices.com). Images are the company's own hosted assets.

const UPLOAD = "https://magical.nepalheliservices.com/storage/public/upload";

export const gwImage = (path: string) => (path.startsWith("http") ? path : `${UPLOAD}/${path}`);

export const company = {
  name: "Galaxy World Travels Services",
  shortName: "Galaxy World Travels",
  legalName: "Galaxy World Travels Services P.Ltd",
  tagline: "Travel & Tour Company In Nepal",
  intro:
    "Welcome to Galaxy World Travels Services. Your next destination starts here — we provide trekking, hiking, tours and mountaineering expeditions across Nepal and beyond.",
  yearsOfExperience: 26,
  logo: gwImage("company/F9GIaaEq3OxOGOEv6uUHR6R4mzr0fj0K54JjCRsF.png"),
  footerLogo: gwImage("company/WK1NCC63JyNZes3auPaSdGFClI4v5UtNF7AY26d8.png"),
  address: "Thamel, Kathmandu, Nepal",
  phones: ["+977 9851044634", "+977 9851312136"],
  whatsapp: "9851044634",
  whatsappUrl: "https://wa.me/9851044634?text=hello%20123",
  email: "galaxyworldtravels@gmail.com",
  mapUrl: "https://maps.app.goo.gl/En4fn6FMvKaSZTja8",
  reviews: {
    google:
      "https://www.google.com/maps/place/Galaxy+World+Travels+Services/@27.7121981,85.3115935,15z/data=!4m6!3m5!1s0x39eb18fdb2a5310d:0xfe9270aa45ba484!8m2!3d27.7121981!4d85.3115935!16s%2Fg%2F11fx9hkshw",
    tripadvisor:
      "https://www.tripadvisor.com/Attraction_Review-g293890-d13336878-Reviews-Galaxy_World_Travels_Services-Kathmandu_Kathmandu_Valley_Bagmati_Zone_Central_Re.html",
  },
  socials: {
    facebook: "https://www.facebook.com",
    youtube: "https://youtube.com",
    instagram: "https://www.instagram.com",
    twitter: "https://www.twitter.com",
  },
  video: "https://www.youtube.com/watch?v=eUpwDAnkgSM",
  about: {
    headline: "Dream, explore and discover the world with Galaxy World Travels Services.",
    paragraphs: [
      "Our company is a leading travel company specialising in crafting exceptional trekking and expedition experiences in Nepal. Dedicated to excellence, we offer expertly organised journeys that highlight the country's natural beauty and cultural richness.",
      "Founded with a passion for showcasing the beauty and diversity of Nepal, Galaxy World Travels Services has grown into a comprehensive travel agency offering a wide array of tours, treks and adventure packages. We craft itineraries for cultural immersion, thrilling adventure and spiritual retreats.",
      "One of our defining features is a dedication to responsible and sustainable tourism — preserving Nepal's natural beauty and cultural heritage while engaging with local communities. From the legendary Everest Base Camp trail to the Annapurna region, our experienced guides support safe, well-planned journeys.",
      "Customer satisfaction is at the forefront of our mission. From personalised itineraries to comfortable accommodation and reliable transportation, our team is always ready to help you customise your dream trip.",
    ],
    values: [
      { title: "Customized itineraries", text: "Journeys shaped around your interests, pace and preferences." },
      { title: "Exclusive deals", text: "Carefully selected departures and seasonal offers across Nepal." },
      { title: "Responsible tourism", text: "Eco-conscious travel that supports local communities and heritage." },
    ],
    images: [
      gwImage("company/kicuIi7jfW4zWLBiaPpqiLAy0zrvlM22lrnTiYIp.png"),
      gwImage("company/0C5UKVWsa0knPval8VosLt0huVozpT5OiiTtPAFh.png"),
    ],
  },
  heroImage: gwImage("package/t9Nn3IuC7uwP8dKJVqUdjk4pdBsE7240FZvcvKv4.jpg"),
};

export type GwDestination = {
  slug: string;
  name: string;
  image: string;
  packages: number;
  summary: string;
};

export const destinations: GwDestination[] = [
  {
    slug: "nepal",
    name: "Nepal",
    image: gwImage("destination/Mztq2Ezdb03kNhD1DFUrC54LKtZqatSy8TN4Ch6K.png"),
    packages: 28,
    summary:
      "A land of diverse landscapes and rich culture, home to the Himalaya, ancient heritage cities and legendary trekking trails.",
  },
  {
    slug: "bhutan",
    name: "Bhutan",
    image: gwImage("destination/XqIujaBwD6UVkyy9gtNDUm5YVAAeRgP0tjpzoXGv.png"),
    packages: 1,
    summary:
      "The last great Himalayan kingdom, known for fortified monasteries, pristine valleys and a deeply preserved Buddhist culture.",
  },
  {
    slug: "tibet",
    name: "Tibet",
    image: gwImage("destination/6ddxgYfiKAk1lyg2Ai3k4ui0LyV93sYzQnYgtrqz.png"),
    packages: 1,
    summary:
      "High plateau landscapes, sacred lakes and the spiritual heart of Lhasa beneath the towering Himalaya.",
  },
  {
    slug: "maldives",
    name: "Maldives",
    image: gwImage("destination/2hYqn5l7QYvSiCVSMtaHo7VK72FUMK73wm6DL9Nb.png"),
    packages: 0,
    summary:
      "Turquoise atolls, overwater villas and quiet beaches — a gentle contrast to the high mountains.",
  },
  {
    slug: "south-india",
    name: "South India",
    image: gwImage("destination/6N7EFYFoIrINMO7Dk140yOfX1q5f2S7Qt6o3uojd.png"),
    packages: 0,
    summary:
      "Temples, backwaters, tea hills and coastline across one of the most culturally layered regions of India.",
  },
  {
    slug: "kailash",
    name: "Kailash",
    image: gwImage("destination/FyKcsxHFtmHUcTkCWGobz1JIgkzOOrSvBnmraHpb.png"),
    packages: 0,
    summary:
      "The sacred Mount Kailash and Lake Mansarovar — a revered pilgrimage destination for many faiths.",
  },
];

export type GwActivity = {
  slug: string;
  title: string;
  icon:
    | "trek"
    | "peak"
    | "culture"
    | "spiritual"
    | "safari"
    | "day"
    | "yoga"
    | "festival"
    | "village"
    | "heli"
    | "adventure"
    | "family"
    | "honeymoon"
    | "corporate"
    | "photo"
    | "education"
    | "volunteer"
    | "holiday";
  description: string;
};

export const activities: GwActivity[] = [
  { slug: "trekking-hiking", title: "Trekking & Hiking", icon: "trek", description: "From gentle valley walks to iconic high-altitude trails through the Himalaya." },
  { slug: "peak-climbing-expedition", title: "Peak Climbing & Expedition", icon: "peak", description: "Guided climbs and expeditions to Nepal's most rewarding summits." },
  { slug: "cultural-heritage-tour", title: "Cultural & Heritage Tour", icon: "culture", description: "UNESCO heritage cities, temples, palaces and living Newari culture." },
  { slug: "religious-spiritual-tours", title: "Religious & Spiritual Tours", icon: "spiritual", description: "Pilgrimage journeys to sacred temples, stupas and Himalayan shrines." },
  { slug: "safari-wildlife-tour", title: "Safari & Wildlife Tour", icon: "safari", description: "Jungle safaris in Chitwan and Bardiya national parks." },
  { slug: "day-tour", title: "Day Tour", icon: "day", description: "Short, rewarding excursions around Kathmandu and beyond." },
  { slug: "yoga-wellness-tour", title: "Yoga & Wellness Tour", icon: "yoga", description: "Restorative retreats blending yoga, nature and Himalayan calm." },
  { slug: "festival-event-tour", title: "Festival & Event Tour", icon: "festival", description: "Experience Nepal's vibrant festivals and cultural celebrations." },
  { slug: "village-homestay-tour", title: "Village & Homestay Tour", icon: "village", description: "Authentic stays with local families in rural Nepal." },
  { slug: "helicopter-tour", title: "Helicopter Tour", icon: "heli", description: "Scenic and pilgrimage helicopter flights to the roof of the world." },
  { slug: "adventure-sports-tour", title: "Adventure & Sports Tour", icon: "adventure", description: "Rafting, bungee, paragliding and adrenaline in the Himalaya." },
  { slug: "family-tour", title: "Family Tour", icon: "family", description: "Comfortable, flexible itineraries designed for all ages." },
  { slug: "honeymoon-tour", title: "Honeymoon Tour", icon: "honeymoon", description: "Romantic escapes to lakeside towns and mountain retreats." },
  { slug: "corporate-group-tour", title: "Corporate & Group Tour", icon: "corporate", description: "Team retreats, incentive trips and group adventures." },
  { slug: "photography-tour", title: "Photography Tour", icon: "photo", description: "Chase light and landscape with photo-focused itineraries." },
  { slug: "educational-research-tour", title: "Educational & Research Tour", icon: "education", description: "Field studies, geography and culture-focused learning journeys." },
  { slug: "voluntourism-tourism", title: "Voluntourism", icon: "volunteer", description: "Meaningful travel combined with community and conservation work." },
  { slug: "holiday-package", title: "Holiday Package", icon: "holiday", description: "All-in-one getaways covering Nepal's highlights." },
];

export type GwPackageCategory =
  | "Honeymoon"
  | "Pilgrimage"
  | "Wild Escape"
  | "Family"
  | "Student"
  | "Corporate/Group"
  | "Multi Country";

export type GwPackage = {
  slug: string;
  title: string;
  country: string;
  days: number;
  price: number | null;
  reviews: number;
  category: GwPackageCategory;
  activity: string;
  image: string;
  summary: string;
  featured?: boolean;
  deal?: boolean;
  dealLabel?: string;
  tripInfo?: { label: string; value: string }[];
  highlights?: string[];
  overview?: string[];
  itinerary?: { day: string; title: string; description: string; altitude?: string }[];
  inclusions?: string[];
  exclusions?: string[];
  packing?: string[];
  routeMap?: string;
};

const pk = (path: string) => gwImage(`package/${path}`);

export const packages: GwPackage[] = [
  {
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Trek",
    country: "Nepal",
    days: 15,
    price: 1090,
    reviews: 3,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("ZA9TI20JxjeejOU5XIvZH10axrHZajeBBytnrwU9.jpg"),
    featured: true,
    summary:
      "The world's most famous trek to the base of Mt. Everest (8,848.86 m), through Sherpa villages, Sagarmatha National Park and the Khumbu glacier.",
    tripInfo: [
      { label: "Destination", value: "Everest, Nepal" },
      { label: "Duration", value: "15 Days" },
      { label: "Activity", value: "Trekking" },
      { label: "Distance", value: "~130 km round-trip" },
      { label: "Trip Difficulty", value: "Moderate to strenuous" },
      { label: "Start / End", value: "Kathmandu" },
      { label: "Max Altitude", value: "5,550 m (Kala Patthar)" },
      { label: "Accommodation", value: "Hotel & teahouse" },
      { label: "Meals", value: "B + L + D" },
      { label: "Group Size", value: "Up to 20" },
      { label: "Best Time", value: "Mar–May / Sep–Dec" },
    ],
    highlights: [
      "Luxurious, carefully chosen lodges blending comfort with the raw beauty of the Everest region.",
      "A 15-day itinerary with sunrise views over the highest peaks and guided cultural stops.",
      "Himalayan cuisine and gourmet dining featuring local flavours and international dishes.",
      "Cultural immersion with the warmth and traditions of the Sherpa people.",
      "Personalised service with private transportation, a dedicated trekking guide and concierge support.",
    ],
    overview: [
      "Everest Base Camp Trek is one of the most thrilling and rewarding trekking experiences in the world — an exhilarating journey through the high Himalaya to the base camp of Mt. Everest (8,848.86 m). It is the most popular trail in the Everest (Khumbu) region and a beautiful heaven in itself.",
      "The Everest region is home to magnificent peaks, glaciers, icefalls and lakes, as well as Sagarmatha National Park, century-old Buddhist monasteries and the culture of the indigenous Sherpa people. It is also a habitat for pheasants, musk deer and Himalayan thar.",
      "The trek begins in Lukla, ascends to Kala Patthar (5,550 m) above Everest Base Camp (5,364 m), and ends after returning to Kathmandu. Along the way you pass colourful Sherpa villages, pine and rhododendron forests, the Dudh Koshi River and countless viewpoints of the great peaks.",
      "A typical 15-day package includes transportation, hotel and teahouse accommodation, permits, guide and porter services, meals on a full-board basis during the trek, and a basic medical kit. Itineraries and services can be customised to your requirements.",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival in Kathmandu", description: "Meet and greet at Tribhuvan International Airport, transfer to the hotel, trip briefing and rest.", altitude: "1,400 m" },
      { day: "Day 2", title: "Kathmandu Sightseeing Tour", description: "Guided tour of UNESCO World Heritage sites including Pashupatinath, Boudhanath, Swoyambhunath and Kathmandu Durbar Square. Trek preparation and permits.", altitude: "1,400 m" },
      { day: "Day 3", title: "Fly to Lukla and trek to Phakding", description: "Scenic mountain flight to Lukla, then the first day of trekking through Sherpa villages to Phakding.", altitude: "2,610 m" },
      { day: "Day 4", title: "Phakding to Namche Bazaar", description: "Gradual uphill through pine forest, national park and Hillary suspension bridges to Namche Bazaar.", altitude: "3,440 m" },
      { day: "Day 5", title: "Acclimatization at Namche Bazaar", description: "Rest day with a hike to Everest View Point and exploration of the Sherpa capital.", altitude: "3,440 m" },
      { day: "Day 6", title: "Namche Bazaar to Tengboche", description: "Trek to Tengboche and visit its ancient monastery with sweeping mountain views.", altitude: "3,860 m" },
      { day: "Day 7", title: "Tengboche to Dingboche", description: "Rolling trail across the Imja Khola to Pangboche and on to Dingboche.", altitude: "4,410 m" },
      { day: "Day 8", title: "Acclimatization at Dingboche", description: "Rest and acclimatization hike above Dingboche for wide Himalayan views.", altitude: "4,410 m" },
      { day: "Day 9", title: "Dingboche to Lobuche", description: "Trek past the Dughla Pass memorials to the mountain village of Lobuche.", altitude: "4,910 m" },
      { day: "Day 10", title: "Lobuche to Gorak Shep to Everest Base Camp", description: "Follow the Khumbu glacier to Gorak Shep, then continue to Everest Base Camp and return.", altitude: "5,364 m" },
      { day: "Day 11", title: "Gorak Shep to Kala Patthar to Pheriche", description: "Sunrise hike to Kala Patthar for the classic Everest panorama, then descend to Pheriche.", altitude: "5,550 m" },
      { day: "Day 12", title: "Pheriche to Namche", description: "Downhill descent back to the Sherpa capital of Namche Bazaar.", altitude: "3,440 m" },
      { day: "Day 13", title: "Namche to Lukla", description: "Continue the descent through familiar villages to Lukla.", altitude: "2,840 m" },
      { day: "Day 14", title: "Fly Lukla to Kathmandu", description: "Morning flight back to Kathmandu, transfer to the hotel and farewell dinner with the team.", altitude: "1,400 m" },
      { day: "Day 15", title: "Departure", description: "Leisure until your transfer to the international airport for departure.", altitude: "1,400 m" },
    ],
    inclusions: [
      "Airport pick-up and drop-off in a private vehicle.",
      "Welcome drinks (non-alcoholic).",
      "3-star hotel accommodation in Kathmandu (BB plan) and teahouse/lodge during the trek (full board).",
      "Kathmandu/Ramechhap–Lukla–Kathmandu round-trip domestic flight.",
      "Medical supplies (first-aid kit).",
      "All government and local taxes, and necessary trekking permits.",
      "Government-licensed guide and porter with food, accommodation, insurance and salary.",
    ],
    exclusions: [
      "Nepalese visa fee.",
      "Trekking, medical and travel insurance (mandatory).",
      "Extra nights and meals not mentioned in the itinerary.",
      "Personal expenses, drinks and tips.",
      "Hot showers and battery charging at teahouses.",
    ],
    packing: [
      "Trekking poles (one pair per person).",
      "Down jacket, fleece jacket, thermal wear and neck gaiter (winter).",
      "Wind- and water-proof trekking trousers, T-shirts and shorts.",
      "Trekking shoes, midweight wool socks and gloves.",
      "LED headlamp with spare batteries.",
      "Sunglasses, sun hat, sunscreen and wool hat.",
      "Water bottle, purification tablets and energy bars.",
      "Personal first-aid kit.",
    ],
    routeMap: pk("C0JizfbGDmwpHtyrtp0qhm8tK90dLRIngR0d1Y2y.jpg"),
  },
  {
    slug: "annapurna-base-camp-treks",
    title: "Annapurna Base Camp Treks",
    country: "Nepal",
    days: 10,
    price: 600,
    reviews: 2,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("iZk9lMQ77gwqebM12usXJy3N4rojy6qPAHRGadwD.jpg"),
    featured: true,
    summary:
      "A 10-day lodge trek into the Annapurna Sanctuary — a dramatic amphitheatre of peaks with the sunrise over Annapurna I as its reward.",
  },
  {
    slug: "annapurna-base-camp-helicopter-tour-from-kathmandu",
    title: "Annapurna Base Camp Helicopter Tour from Kathmandu",
    country: "Nepal",
    days: 1,
    price: null,
    reviews: 3,
    category: "Family",
    activity: "helicopter-tour",
    image: pk("KMnYR97lzqGxoB8JR9MmmGm5fjir0M2lJjRufevm.jpg"),
    featured: true,
    deal: true,
    dealLabel: "25% OFF",
    summary:
      "A single-day helicopter flight from Kathmandu to the Annapurna Base Camp for close-up views of the Annapurna massif — no trekking required.",
  },
  {
    slug: "manaslu-circuit-trek",
    title: "Manaslu Circuit Trek",
    country: "Nepal",
    days: 15,
    price: 895,
    reviews: 3,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("TZiJeXjDgyezEQbTtOTyDppfLVOZli38gRdUkS7Z.jpg"),
    featured: true,
    deal: true,
    dealLabel: "25% OFF",
    summary:
      "A remote and spectacular circuit around Mt. Manaslu (8,163 m), crossing the Larkya La and weaving through Tibetan-influenced villages.",
  },
  {
    slug: "langtang-valley-region",
    title: "Langtang Valley Region",
    country: "Nepal",
    days: 11,
    price: null,
    reviews: 3,
    category: "Student",
    activity: "trekking-hiking",
    image: pk("zR1en70LGBqZDLEibERke4m4RwvGqCIdmZUVtp3K.jpg"),
    featured: true,
    summary:
      "An accessible glacier valley close to Kathmandu, through Tamang villages and rhododendron forest beneath Langtang Lirung.",
  },
  {
    slug: "gokyo-lake-trek",
    title: "Gokyo Lake Trek",
    country: "Nepal",
    days: 14,
    price: null,
    reviews: 3,
    category: "Student",
    activity: "trekking-hiking",
    image: pk("SJwg1k0u7YxULmSEO8WsDwx1WioaSZBiOw27baX2.jpg"),
    featured: true,
    summary:
      "A quieter Everest-region trek past the turquoise Gokyo Lakes to Gokyo Ri, with some of the finest views of Everest and Cho Oyu.",
  },
  {
    slug: "poon-hill-trek",
    title: "Poon Hill Trek",
    country: "Nepal",
    days: 8,
    price: 380,
    reviews: 3,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("vl0NqIM9S55MXlG0zHb0jU85SY0NkvqV6rbAuwQc.jpg"),
    summary:
      "A short, rewarding Annapurna foothill trek famous for the sunrise panorama over Dhaulagiri, Annapurna and Machhapuchhre.",
  },
  {
    slug: "pokhara-tour-package",
    title: "Pokhara Tour Package",
    country: "Nepal",
    days: 6,
    price: 260,
    reviews: 3,
    category: "Honeymoon",
    activity: "honeymoon-tour",
    image: pk("oZkDhfgkUpGCKKCuyi3LtfJFA72QIC53Ccr4DHk4.jpg"),
    featured: true,
    summary:
      "Lakeside relaxation, Phewa Lake, World Peace Pagoda and sunrise at Sarangkot — a gentle introduction to Nepal's adventure capital.",
  },
  {
    slug: "upper-mustang-trek",
    title: "Upper Mustang Trek",
    country: "Nepal",
    days: 17,
    price: null,
    reviews: 0,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("t9Nn3IuC7uwP8dKJVqUdjk4pdBsE7240FZvcvKv4.jpg"),
    summary:
      "Into the rain-shadow of the Himalaya and the walled city of Lo Manthang — a Tibetan plateau landscape of ochre cliffs and ancient monasteries.",
  },
  {
    slug: "kanchenjunga-circuit-trek",
    title: "Kanchenjunga Circuit Trek",
    country: "Nepal",
    days: 21,
    price: 1400,
    reviews: 4,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("EEVnMeGtYwQ3fDCLi359lhsXpYSOs5NnA0pFofmd.jpg"),
    summary:
      "A wild, remote circuit beneath the world's third-highest mountain, through rhododendron forest and traditional Limbu villages.",
  },
  {
    slug: "makalu-base-camp-trekking",
    title: "Makalu Base Camp Trekking",
    country: "Nepal",
    days: 21,
    price: null,
    reviews: 3,
    category: "Corporate/Group",
    activity: "trekking-hiking",
    image: pk("pi9u2WUE8q0sZBWuc93jWqayY9EVudPpRkgPahW4.jpg"),
    summary:
      "A challenging expedition-style trek to the base of Mt. Makalu (8,463 m), deep in the remote eastern Himalaya.",
  },
  {
    slug: "helambu-classical-trekking",
    title: "Helambu Classical Trekking",
    country: "Nepal",
    days: 11,
    price: null,
    reviews: 3,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("UcQTFWbxORhkyyVrSpRdiKj3GtzKbGGCdt10uYQi.jpg"),
    summary:
      "A close-to-Kathmandu trail through Sherpa and Tamang villages, terraced fields and peaceful ridge-top monasteries.",
  },
  {
    slug: "tsum-valley-trekking",
    title: "Tsum Valley Trekking",
    country: "Nepal",
    days: 19,
    price: null,
    reviews: 2,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("SLMOed9O2z63NRPOQ7WX4v9CY3tamw6mMhPnctg5.jpg"),
    summary:
      "The hidden 'valley of happiness' behind Manaslu — ancient monasteries, mani walls and a deeply preserved Buddhist culture.",
  },
  {
    slug: "dhaulagiri-trekking",
    title: "Dhaulagiri Trekking",
    country: "Nepal",
    days: 21,
    price: null,
    reviews: 0,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("RaN2UzGsDZ48OzmRa43cObnUC3MUg9UXWRCYSkDE.jpg"),
    summary:
      "A demanding circuit around Dhaulagiri (8,167 m), crossing high passes and remote moraine country with few other trekkers.",
  },
  {
    slug: "everest-panorama-trek",
    title: "Everest Panorama Trek",
    country: "Nepal",
    days: 11,
    price: null,
    reviews: 1,
    category: "Corporate/Group",
    activity: "trekking-hiking",
    image: pk("vYHrLvZrsjFXRVJhj6rqFAeFzm3fFmm3mDLVNzX8.jpg"),
    deal: true,
    dealLabel: "25% OFF",
    summary:
      "A shorter Everest-region trek to Tengboche and the Everest View Hotel, ideal for travellers short on time but hungry for mountain views.",
  },
  {
    slug: "gosaikunda-lake-trekking",
    title: "Gosaikunda Lake Trekking",
    country: "Nepal",
    days: 8,
    price: null,
    reviews: 0,
    category: "Family",
    activity: "religious-spiritual-tours",
    image: pk("jM1MZH6fuX05rWTikWUyiq5evwclIly9LNiQqHYd.jpg"),
    deal: true,
    dealLabel: "25% OFF",
    summary:
      "A sacred alpine lake pilgrimage in the Langtang region, revered by Hindus and Buddhists and ringed by high peaks.",
  },
  {
    slug: "kathmandu-nagarkot-tour",
    title: "Kathmandu Nagarkot Tour",
    country: "Nepal",
    days: 5,
    price: null,
    reviews: 3,
    category: "Family",
    activity: "cultural-heritage-tour",
    image: pk("qoMsUJA89dK5BVmXQAN35oVim9V3xGKTV3grMkXB.png"),
    summary:
      "Heritage sightseeing in the Kathmandu Valley paired with a hilltop sunrise over the Himalaya from Nagarkot.",
  },
  {
    slug: "chitwan-jungle-safari-nepal-wildlife-safari",
    title: "Chitwan Jungle Safari – Nepal Wildlife Safari",
    country: "Nepal",
    days: 3,
    price: null,
    reviews: 3,
    category: "Wild Escape",
    activity: "safari-wildlife-tour",
    image: pk("FuaXgXumEQRjdZmHmL4ysNdw1jHqurj7JiJAExpj.jpg"),
    summary:
      "A short escape into Chitwan National Park — canoe rides, jungle walks and the chance to see rhino, deer and birdlife.",
  },
  {
    slug: "bardiya-jungle-safari",
    title: "Bardiya Jungle Safari",
    country: "Nepal",
    days: 5,
    price: null,
    reviews: 3,
    category: "Wild Escape",
    activity: "safari-wildlife-tour",
    image: pk("KtEPUBP4G31UDAKGKr6GWD4rg09qQk7RyqAjtBnp.jpg"),
    deal: true,
    dealLabel: "25% OFF",
    summary:
      "Nepal's wildest park, a quieter alternative to Chitwan with excellent chances for tiger, elephant and river dolphins.",
  },
  {
    slug: "bungee-jumping-in-nepal",
    title: "Bungee Jumping In Nepal",
    country: "Nepal",
    days: 4,
    price: null,
    reviews: 3,
    category: "Family",
    activity: "adventure-sports-tour",
    image: pk("oO9nSUsUxfiGR5pU9qoRKMVpDrlzHwWJJEt1yQFm.png"),
    summary:
      "A short adrenaline break near the Tibetan border, combining bungee, canyon swings and the Bhote Koshi valley.",
  },
  {
    slug: "bhote-koshi-river-rafting",
    title: "Bhote Koshi River Rafting",
    country: "Nepal",
    days: 1,
    price: null,
    reviews: 3,
    category: "Corporate/Group",
    activity: "adventure-sports-tour",
    image: pk("oIHHhzvfTSrHFiLspSESsaNnQQ7XHC8fSlnAdIvu.png"),
    summary:
      "One of Nepal's most exciting short white-water runs, best done in the monsoon-fed months for maximum adrenaline.",
  },
  {
    slug: "upper-dolpo-trekking",
    title: "Upper Dolpo Trekking",
    country: "Nepal",
    days: 25,
    price: null,
    reviews: 0,
    category: "Corporate/Group",
    activity: "trekking-hiking",
    image: pk("4sVOUMDDET3jcfwrTo5F6PERTrBZjCxFeY1I8Is1.jpg"),
    summary:
      "A legendary trans-Himalayan trek through the remote, Tibetan-influenced Dolpo plateau and its ancient Buddhist culture.",
  },
  {
    slug: "tamang-heritage-valley-trekking",
    title: "Tamang Heritage Valley Trekking",
    country: "Nepal",
    days: 11,
    price: null,
    reviews: 0,
    category: "Corporate/Group",
    activity: "village-homestay-tour",
    image: pk("tttWDznJzBQqNcCbv5eRag5FSgeKtv7eVxcv8X79.jpg"),
    summary:
      "A cultural trail near the Tibetan border through Tamang villages, homestays and terraced highland farms.",
  },
  {
    slug: "rock-climbing-in-nepal",
    title: "Rock Climbing in Nepal",
    country: "Nepal",
    days: 2,
    price: null,
    reviews: 3,
    category: "Corporate/Group",
    activity: "peak-climbing-expedition",
    image: pk("llC9GAnmMwOt1BKUj5jpKV1l8K53dh9ksjz9Umj8.jpg"),
    summary:
      "A short introduction to outdoor climbing on Nepal's accessible crags, suitable for beginners and improvers.",
  },
  {
    slug: "pisang-peak-climbing",
    title: "Pisang Peak Climbing",
    country: "Nepal",
    days: 20,
    price: null,
    reviews: 0,
    category: "Corporate/Group",
    activity: "peak-climbing-expedition",
    image: pk("74S5ypKdWXNKtpOh05CilMPPZcT7EM22dgvRqwh5.jpg"),
    summary:
      "A popular first Himalayan summit above the Annapurna Circuit, rewarded with sweeping views of the Annapurna massif.",
  },
];

export const packageCategories: GwPackageCategory[] = [
  "Honeymoon",
  "Pilgrimage",
  "Wild Escape",
  "Family",
  "Student",
  "Corporate/Group",
  "Multi Country",
];

export function getPackage(slug: string) {
  return packages.find((item) => item.slug === slug);
}

export function packagesByActivity(slug: string) {
  return packages.filter((item) => item.activity === slug);
}

export function packagesByCategory(category: GwPackageCategory) {
  return packages.filter((item) => item.category === category);
}

export function packagesForDestination(slug: string) {
  if (slug === "nepal") return packages;
  return packages.filter((item) => item.country.toLowerCase() === slug.replace("-", " "));
}

export type GwTestimonial = { name: string; role: string; quote: string; image: string };

export const testimonials: GwTestimonial[] = [
  {
    name: "Yaiza Lbanze",
    role: "Musician / Alpha",
    image: gwImage("company/naXqMU3asqiso43v2b22wWC4NzRQIVeZSZrCk2xD.jpg"),
    quote:
      "I recently booked a trekking expedition with this company in Nepal and couldn't be happier with the entire experience. From the moment I contacted them, the team was responsive, knowledgeable and attentive to my needs.",
  },
  {
    name: "Alexeder Tsoi",
    role: "France",
    image: gwImage("company/2eSPjBDBActhf6vDFCJohin56SORlzEKALM6H7OH.jpg"),
    quote:
      "Alexander's journey through Nepal was nothing short of awe-inspiring. From the majestic Himalayan peaks to the bustling streets of Kathmandu, every moment was filled with wonder and adventure. The kindness of the Nepalese people left a lasting impression.",
  },
  {
    name: "Pierr Sehmitt",
    role: "Traveller",
    image: gwImage("company/tWIICJmbTyHRkCbXgFi0AfezdSsHOhbN8gqeD1ev.jpg"),
    quote:
      "Nepal is a dream come true! From the majestic peaks of the Himalayas to the streets of Kathmandu, every moment felt like an adventure. Trekking through the Annapurna region was undoubtedly the highlight, with breathtaking views at every turn.",
  },
];

export type GwService = { slug: string; title: string; description: string; image: string };

export const services: GwService[] = [
  { slug: "trekking", title: "Trekking", description: "Start trekking from the extreme hills to the coolest mountain regions of Nepal.", image: gwImage("company/ffljEAAIPzG6s9d3h6nwW1UhPKVB3F3eGF7MJn4U.jpg") },
  { slug: "mountaineering", title: "Mountaineering", description: "Step onto the tallest mountain regions such as Everest and the Annapurna massif.", image: gwImage("company/Ab6czOu5jiaqGBeyfNWvrF3eBzVnx0iTB6KEBpgT.jpg") },
  { slug: "wildlife-nature", title: "Wildlife & Nature", description: "Explore conserved areas and jungle safaris in the Terai and hill regions.", image: gwImage("company/0aTB0PxLtZkoffX5cJYy7pzzE4RzW1vaBocyBxe2.jpg") },
  { slug: "hiking", title: "Hiking", description: "Short hikes around the valley and nearby hills, full of fresh air and happiness.", image: gwImage("company/hC85ExLi9cTtSM51bixXz9XWOIVYovDastiOBTpJ.jpg") },
  { slug: "tours-sightseeing", title: "Tours & Sightseeing", description: "Explore heritage, culture and nature while visiting Nepal's top destinations.", image: gwImage("company/IVq3N2AuMjT2kIxLWT9EoRxGzUSMgTbrNnHb7xB5.jpg") },
];

export type GwBlogPost = {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  body: string[];
};

export const blogPosts: GwBlogPost[] = [
  {
    slug: "trekking-for-beginners-a-step-by-step-guide",
    title: "Trekking for Beginners: A Step-by-Step Guide",
    category: "Travel Tips",
    author: "Galaxy World Travel Services",
    date: "15 Feb",
    readTime: "8 min read",
    image: gwImage("blog/0vI1rGi58q4krfGGtxZrL4EYsi983rHByeQNSUHT.jpg"),
    excerpt:
      "New to trekking? Here is a simple, practical path from choosing your first trail to packing smart and walking comfortably in the Himalaya.",
    body: [
      "Trekking in Nepal does not have to start with Everest. The country offers gentle valley walks, ridge trails and short foothill routes that are perfect for first-timers. The key is to choose a trail that matches your fitness, the season and the number of days you can spare.",
      "Begin with a short itinerary of three to seven days. Trails around Kathmandu, the Annapurna foothills and the Langtang region are good places to build confidence. A shorter route lets you test your boots and your pace without committing to high altitude.",
      "Walk regularly in the weeks before you travel. Hills, stairs and longer weekend walks will prepare your legs far better than last-minute gym sessions. On the trail, go slowly, drink water often and take the acclimatisation days seriously.",
      "Pack light and layer up. A comfortable backpack, broken-in boots, warm layers, a waterproof shell, sun protection and a water filter cover most situations. Teahouses provide bedding, so you rarely need to carry more than a warm sleeping bag in the colder months.",
      "Finally, travel with an open mind. Himalayan weather and mountain logistics can change plans, so build a buffer day into your schedule and enjoy the journey as much as the destination.",
    ],
  },
  {
    slug: "top-5-traveling-place-in-nepal-which-can-be-done",
    title: "Top 5 Traveling Places In Nepal Which Can Be Done",
    category: "Travel Tips",
    author: "Galaxy World Travel Services",
    date: "15 Feb",
    readTime: "6 min read",
    image: gwImage("blog/tWYfD2vhpCGfzaUKPiltgXiIiZlVKGmPgLYtLmjy.jpg"),
    excerpt:
      "From the peaks of the Khumbu to the jungles of Chitwan, these are five memorable Nepal journeys you can actually plan and complete.",
    body: [
      "Nepal packs an extraordinary range of experiences into a small country. Whether you have a week or a month, these five trip ideas cover mountains, culture, wildlife and pilgrimage.",
      "Everest region: even a short Everest Panorama trek reaches Tengboche and the famous view of the Khumbu peaks. For the ambitious, the full Everest Base Camp trek is a life-list journey.",
      "Annapurna region: the Annapurna Base Camp trek and the Poon Hill sunrise are two of Nepal's most rewarding and accessible mountain experiences, with warm teahouses and spectacular views.",
      "Chitwan or Bardiya: head to the lowlands for jungle safaris, canoe trips and a chance to see rhinos, tigers and rich birdlife. Bardiya is the quieter, wilder alternative.",
      "Pilgrimage and heritage: combine the temples of Kathmandu with a visit to sacred sites such as Gosaikunda or Muktinath. These journeys offer culture and landscape in equal measure.",
    ],
  },
  {
    slug: "unveiling-the-jewel-of-the-himalayas-promoting-nepal-tourism-globally",
    title: "Unveiling the Jewel of the Himalayas: Promoting Nepal Tourism Globally",
    category: "Travel Tips",
    author: "Galaxy World Travel Services",
    date: "04 Dec",
    readTime: "7 min read",
    image: gwImage("blog/5kCVOkbVbkTW3ICp86nVuylTumXSZkRROf39g1ZP.jpg"),
    excerpt:
      "Nepal's Mountains, culture and people deserve a place on every traveller's list. Here is why the country is a jewel of the Himalayas.",
    body: [
      "Nepal is often described as a jewel of the Himalayas, and for good reason. Within a compact geography, travellers find the world's highest peaks, ancient cities, deep forests and a remarkable diversity of cultures and languages.",
      "Tourism has long been central to Nepal's economy and identity. Responsible travel helps ensure that the benefits of visitors reach local communities, guides, porters and families in the mountains.",
      "The country's appeal is not only its landscapes. Festivals, food, craftsmanship and the warmth of its people make even a short visit memorable, and many travellers return again and again.",
      "As Nepal continues to develop its tourism offering, sustainable practices and community-led experiences are becoming more important than ever. Choosing local operators and respecting the environment makes a real difference.",
      "Whether you come for a trek, a pilgrimage, a safari or simply the view, Nepal rewards curiosity. It is a destination that stays with you long after you leave.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((item) => item.slug === slug);
}

export const faqs = [
  { q: "What types of tours does your company offer in Nepal?", a: "We offer a wide range of tours in Nepal, including cultural tours, trekking expeditions, adventure activities such as rafting and paragliding, wildlife safaris, and pilgrimage tours to sacred sites." },
  { q: "What is the best time of year to visit Nepal?", a: "The best time depends on the experience you seek. Generally, spring (March to May) and autumn (September to November) offer the most favourable weather for trekking and outdoor activities, though Nepal's diverse climate means there is something to enjoy year-round." },
  { q: "Do I need a visa to visit Nepal, and how can I obtain one?", a: "Most visitors require a visa, which can be obtained on arrival at Tribhuvan International Airport in Kathmandu or at land border crossings. Fees and requirements vary by nationality, so please check with the nearest Nepalese embassy or consulate before travelling." },
  { q: "What should I pack for a trekking adventure in Nepal?", a: "Essentials include sturdy hiking boots, layered clothing for changing weather, a good backpack, water purification tablets or a filter, sunscreen, a hat, sunglasses and a first-aid kit. We provide detailed packing lists for every trek." },
  { q: "Are your trekking guides experienced and certified?", a: "Yes. Our trekking guides are highly experienced, knowledgeable and certified by the relevant authorities in Nepal, and they undergo regular training." },
  { q: "What safety measures are in place during trekking expeditions?", a: "Safety is our top priority. We provide experienced guides, carry appropriate safety equipment, conduct risk assessments and follow local regulations and guidelines." },
  { q: "Can you accommodate special dietary requirements?", a: "Yes, we can accommodate vegetarian, vegan, gluten-free and allergy-friendly requirements. Please inform us when booking and we will do our best to cater to your needs." },
  { q: "What is the tipping culture in Nepal?", a: "Tipping is appreciated but not mandatory. It is customary to tip guides, porters and service staff for exceptional service, and we are happy to share guidance." },
  { q: "Is travel insurance required for visiting Nepal?", a: "While not mandatory, we highly recommend comprehensive travel insurance covering medical emergencies, trip cancellations and evacuation for peace of mind." },
  { q: "How do I book a tour with your company?", a: "Browse our packages, send us an enquiry with your preferences and travel dates, and our team will help customise your itinerary and make the booking process smooth and hassle-free." },
];

export const whyChooseUs = [
  { title: "Expert Guidance", text: "Get personalised advice from skilled agents who tailor trips to fit your needs perfectly." },
  { title: "Time Efficiency", text: "Save valuable time by letting experts manage bookings, schedules and reservations." },
  { title: "Stress Reduction", text: "Avoid the hassle of trip planning by leaving complex details to seasoned professionals." },
  { title: "Safety & Security", text: "Travel with confidence, knowing expert support is available in unexpected situations." },
];

export type GwLegalPage = { slug: string; title: string; intro: string; sections: { heading: string; body: string }[] };

export const legalPages: GwLegalPage[] = [
  {
    slug: "terms-and-condition",
    title: "Terms and Conditions",
    intro: "These terms outline the general basis on which Galaxy World Travels Services arranges travel and trekking services. Please read them carefully before booking.",
    sections: [
      { heading: "Bookings", body: "A booking is confirmed once we receive your enquiry, agree the itinerary and receive any required deposit. Final details, prices and inclusions are confirmed in writing for each trip." },
      { heading: "Payments", body: "Deposits and balance payments are agreed in advance. Payment methods and schedules are confirmed by our team at the time of booking." },
      { heading: "Changes and cancellation", body: "Mountain travel can be affected by weather, permits and other conditions beyond our control. Where changes are necessary, we will offer the nearest reasonable alternative. Cancellation terms are agreed per booking." },
      { heading: "Responsibility", body: "Travellers are responsible for valid documents, insurance and personal fitness. Our team and partners take reasonable care, but adventure travel carries inherent risks that should be understood in advance." },
    ],
  },
  {
    slug: "payment-procedure",
    title: "Payment Procedure",
    intro: "A simple overview of how payments work when you book with Galaxy World Travels Services.",
    sections: [
      { heading: "Enquiry and quotation", body: "Share your dates and preferences and we will prepare a detailed quotation with inclusions, exclusions and total cost." },
      { heading: "Deposit", body: "A deposit confirms your place and lets us begin arranging permits, guides and accommodation. The amount is confirmed at booking." },
      { heading: "Balance", body: "The remaining balance is due before departure, as stated in your booking confirmation. We will send clear instructions and reminders." },
      { heading: "Receipts", body: "Receipts are issued for every payment. Please keep them for your records and share any questions with our team." },
    ],
  },
  {
    slug: "travel-insurance",
    title: "Travel Insurance",
    intro: "We strongly recommend comprehensive travel insurance for every journey in Nepal.",
    sections: [
      { heading: "Why insurance matters", body: "Trekking and adventure travel involve altitude, weather and remote terrain. Insurance protects you against medical emergencies, evacuation, delays and lost luggage." },
      { heading: "What to look for", body: "Choose a policy that covers high-altitude trekking up to your maximum altitude, emergency helicopter evacuation, medical treatment and trip cancellation." },
      { heading: "Documentation", body: "Carry a copy of your policy and emergency contact details, and share them with your guide where useful." },
    ],
  },
  {
    slug: "legals",
    title: "Legal Information",
    intro: "Company and legal information for Galaxy World Travels Services P.Ltd.",
    sections: [
      { heading: "Company", body: "Galaxy World Travels Services P.Ltd is a travel and tour company based in Thamel, Kathmandu, Nepal, offering trekking, tours and adventure travel." },
      { heading: "Contact", body: "For any legal or company enquiries, please email galaxyworldtravels@gmail.com or call +977 9851044634." },
      { heading: "Content", body: "Information on this website is provided in good faith for trip planning. Details such as prices, itineraries and availability are confirmed directly with our team at the time of booking." },
    ],
  },
];

export function getLegalPage(slug: string) {
  return legalPages.find((item) => item.slug === slug);
}

export const companyStats = [
  { value: "26", label: "Years of Experience" },
  { value: "30+", label: "Curated Packages" },
  { value: "6", label: "Destinations" },
  { value: "18", label: "Activity Types" },
];

export const formatPrice = (price: number | null) =>
  price === null ? "Price on request" : `US$ ${price.toLocaleString("en-US")}`;
