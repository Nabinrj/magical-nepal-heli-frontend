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
  logo: gwImage("company/F9GIaaEq3OxOGOEv6uUHR6R4mzr0fj0K54JjCRsF.png"),
  footerLogo: gwImage("company/WK1NCC63JyNZes3auPaSdGFClI4v5UtNF7AY26d8.png"),
  address: "Thamel, Kathmandu, Nepal",
  phones: ["+977 9851044634"],
  whatsapp: "9851044634",
  whatsappUrl: "https://wa.me/9779851044634?text=Hello%2C%20I%27d%20like%20to%20ask%20about%20a%20trip.",
  email: "galaxyworldtravels@gmail.com",
  mapUrl: "https://maps.app.goo.gl/En4fn6FMvKaSZTja8",
  reviews: {
    google:
      "https://www.google.com/maps/place/Galaxy+World+Travels+Services/@27.7121981,85.3115935,15z/data=!4m6!3m5!1s0x39eb18fdb2a5310d:0xfe9270aa45ba484!8m2!3d27.7121981!4d85.3115935!16s%2Fg%2F11fx9hkshw",
    tripadvisor:
      "https://www.tripadvisor.com/Attraction_Review-g293890-d13336878-Reviews-Galaxy_World_Travels_Services-Kathmandu_Kathmandu_Valley_Bagmati_Zone_Central_Re.html",
  },
  socials: {
    facebook: "",
    youtube: "",
    instagram: "",
    twitter: "",
  },
  video: "https://www.youtube.com/watch?v=eUpwDAnkgSM",
  about: {
    headline: "A Kathmandu starting point for journeys across Nepal and the Himalaya.",
    paragraphs: [
      "Galaxy World Travels Services is based in Thamel, Kathmandu. The published travel catalogue covers trekking, tours, cultural visits, wildlife experiences and selected mountain journeys in Nepal and nearby destinations.",
      "The most useful trip plan begins with a conversation about dates, group size, interests, pace and comfort. A clear proposal should set out the route, overnight stops, transport, accommodation, meals, guide arrangements and the items that are not included.",
      "Mountain itineraries can change with weather, access, permits, flight operations and local conditions. Those details should be checked for the travel dates rather than assumed from a general package description.",
      "Before paying a deposit, ask for the complete written itinerary, a current quotation, the confirmed inclusions and exclusions, payment instructions, and the cancellation or change terms that apply to your booking.",
    ],
    values: [
      { title: "Clear itineraries", text: "Understand the route, duration, overnight stops and travel arrangements before you confirm." },
      { title: "Personal planning", text: "Discuss your dates, interests, group and preferred pace before settling on an itinerary." },
      { title: "Responsible choices", text: "Ask how local guides, accommodation providers and transport partners are involved in your trip." },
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
  price: null;
  category: GwPackageCategory;
  activity: string;
  image: string;
  summary: string;
  featured?: boolean;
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
    price: null,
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
    price: null,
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
    category: "Family",
    activity: "helicopter-tour",
    image: pk("KMnYR97lzqGxoB8JR9MmmGm5fjir0M2lJjRufevm.jpg"),
    featured: true,
    summary:
      "A single-day helicopter flight from Kathmandu to the Annapurna Base Camp for close-up views of the Annapurna massif — no trekking required.",
  },
  {
    slug: "manaslu-circuit-trek",
    title: "Manaslu Circuit Trek",
    country: "Nepal",
    days: 15,
    price: null,
    category: "Family",
    activity: "trekking-hiking",
    image: pk("TZiJeXjDgyezEQbTtOTyDppfLVOZli38gRdUkS7Z.jpg"),
    featured: true,
    summary:
      "A remote and spectacular circuit around Mt. Manaslu (8,163 m), crossing the Larkya La and weaving through Tibetan-influenced villages.",
  },
  {
    slug: "langtang-valley-region",
    title: "Langtang Valley Region",
    country: "Nepal",
    days: 11,
    price: null,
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
    price: null,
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
    price: null,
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
    price: null,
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
    category: "Corporate/Group",
    activity: "trekking-hiking",
    image: pk("vYHrLvZrsjFXRVJhj6rqFAeFzm3fFmm3mDLVNzX8.jpg"),
    summary:
      "A shorter Everest-region trek to Tengboche and the Everest View Hotel, ideal for travellers short on time but hungry for mountain views.",
  },
  {
    slug: "gosaikunda-lake-trekking",
    title: "Gosaikunda Lake Trekking",
    country: "Nepal",
    days: 8,
    price: null,
    category: "Family",
    activity: "religious-spiritual-tours",
    image: pk("jM1MZH6fuX05rWTikWUyiq5evwclIly9LNiQqHYd.jpg"),
    summary:
      "A sacred alpine lake pilgrimage in the Langtang region, revered by Hindus and Buddhists and ringed by high peaks.",
  },
  {
    slug: "kathmandu-nagarkot-tour",
    title: "Kathmandu Nagarkot Tour",
    country: "Nepal",
    days: 5,
    price: null,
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
    category: "Wild Escape",
    activity: "safari-wildlife-tour",
    image: pk("KtEPUBP4G31UDAKGKr6GWD4rg09qQk7RyqAjtBnp.jpg"),
    summary:
      "Nepal's wildest park, a quieter alternative to Chitwan with excellent chances for tiger, elephant and river dolphins.",
  },
  {
    slug: "bungee-jumping-in-nepal",
    title: "Bungee Jumping In Nepal",
    country: "Nepal",
    days: 4,
    price: null,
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
  { q: "What kinds of trips are listed?", a: "The catalogue includes trekking, cultural tours, wildlife experiences, pilgrimage journeys, selected helicopter trips and other activities. Each package page is a starting point; ask the company to confirm which services are available for your dates." },
  { q: "When is the best time to visit Nepal?", a: "The best season depends on the region and activity. Spring and autumn are popular for many trekking routes, while other areas and experiences have different seasonal patterns. Check the current route conditions and proposed travel dates before confirming." },
  { q: "Where can I check visa and entry requirements?", a: "Visa and entry rules depend on nationality and can change. Check the latest requirements with the official Nepal immigration authority or the relevant embassy before travelling." },
  { q: "What should I pack for a trek?", a: "Packing depends on the route, season, maximum altitude and accommodation. Ask for a trip-specific packing list and confirm what equipment, if any, is included or available to hire." },
  { q: "How can I check the guide arrangements?", a: "Ask who will provide the guiding service, the assigned guide's name and relevant qualifications, the group size, and what support is available during the trip. Request the arrangements in writing before payment." },
  { q: "What safety information should I confirm?", a: "Ask about the responsible activity operator, guide arrangements, equipment, route conditions, emergency procedures and insurance requirements for the activities in your itinerary. Mountain and adventure travel involve risks; no provider can guarantee that conditions will remain unchanged." },
  { q: "Can dietary or accessibility needs be considered?", a: "Share dietary, mobility, medical or other relevant needs before an itinerary is agreed. Ask the company to confirm in writing what can be accommodated by each hotel, restaurant, transport provider or activity supplier." },
  { q: "Are tips included in the package?", a: "Do not assume tips are included. Ask for the quotation to identify included services, optional costs and any customary gratuities separately." },
  { q: "What insurance should I arrange?", a: "Check that your travel insurance covers the actual activities and maximum altitude in your itinerary, including medical treatment, evacuation, trip interruption and cancellation where required. Confirm the policy wording with your insurer." },
  { q: "When is my trip confirmed?", a: "An enquiry or preliminary quotation is not a confirmed booking. Request written confirmation that identifies the responsible company, final itinerary, total price, payment beneficiary, payment schedule and cancellation or change terms before sending money." },
];

export const whyChooseUs = [
  { title: "A clear itinerary", text: "Review the route, overnight stops, transport and day-by-day plan before agreeing to travel." },
  { title: "A current quotation", text: "Ask for the total cost for your dates and group, with inclusions and exclusions shown separately." },
  { title: "Trip-specific preparation", text: "Confirm the guide arrangements, permits, insurance requirements and activity conditions for your route." },
  { title: "Written arrangements", text: "Keep the final itinerary, payment instructions and cancellation or change terms with your booking records." },
];

export type GwLegalPage = { slug: string; title: string; intro: string; sections: { heading: string; body: string }[] };

export const legalPages: GwLegalPage[] = [
  {
    slug: "terms-and-condition",
    title: "Terms and Conditions",
    intro: "This page is a general information draft. The current written proposal, booking confirmation and agreed terms for each trip must be supplied and approved before any booking is accepted.",
    sections: [
      { heading: "Trip proposal", body: "Before confirming, request a dated itinerary and quotation showing the route, duration, group size, accommodation, transport, inclusions, exclusions and total price." },
      { heading: "Booking confirmation", body: "An enquiry or preliminary quotation is not a confirmed booking. Ask for written confirmation identifying the responsible business, services, payment beneficiary and the terms that apply." },
      { heading: "Changes and cancellation", body: "Ask for the complete cancellation, refund, amendment and weather-disruption terms in writing before making payment. Do not rely on a general description where the trip-specific terms are missing." },
      { heading: "Review before launch", body: "The final contractual terms, governing law, liability provisions and consumer information must be supplied and approved by the company and its legal adviser before this page is published as a binding policy." },
    ],
  },
  {
    slug: "payment-procedure",
    title: "Payment Procedure",
    intro: "Payment information should always be confirmed in a current written quotation or invoice issued by the responsible business.",
    sections: [
      { heading: "Review the quotation", body: "Check the total price, currency, validity period, what is included and excluded, payment due dates and any supplier charges before proceeding." },
      { heading: "Verify the payee", body: "Confirm that the payment beneficiary and account details match the business details on the written booking documents. Ask the company through its independently confirmed contact channel if anything differs." },
      { heading: "Keep your records", body: "Retain the quotation, booking confirmation, payment receipt and messages documenting any agreed changes." },
      { heading: "Company approval required", body: "The actual deposit amount, payment methods, deadlines, refund process and applicable charges must be provided and approved by the company before this page is treated as its payment policy." },
    ],
  },
  {
    slug: "travel-insurance",
    title: "Travel Insurance",
    intro: "Travellers should review insurance cover against the activities, route and maximum altitude in their own itinerary.",
    sections: [
      { heading: "Check the activities", body: "Confirm that the policy covers the activities you plan to undertake, including trekking, climbing, rafting or helicopter travel where relevant." },
      { heading: "Altitude and evacuation", body: "For high-altitude travel, check the maximum altitude covered, medical treatment, emergency evacuation and any exclusions that apply." },
      { heading: "Read the policy wording", body: "Check exclusions, pre-existing condition rules, trip cancellation, delays and the insurer's emergency contact process. Confirm suitability directly with your insurer." },
    ],
  },
  {
    slug: "legals",
    title: "Legal Information",
    intro: "Company details and legal information should be checked against the current official registration and contact documents before publication.",
    sections: [
      { heading: "Public-facing name", body: "The website uses the name Galaxy World Travels Services. The exact legal entity name and registration details must be confirmed from current company documents." },
      { heading: "Contact information", body: "The staging data currently contains Thamel, Kathmandu, a telephone number and an email address. The company must confirm the official contact records before the site is published." },
      { heading: "Website content", body: "Package descriptions, routes, inclusions, prices and availability are subject to confirmation for the requested travel dates. The final booking documents should state the arrangements agreed by the parties." },
    ],
  },
];

export function getLegalPage(slug: string) {
  return legalPages.find((item) => item.slug === slug);
}

export const formatPrice = (price: number | null) => {
  void price;
  return "Request a current quote";
};
