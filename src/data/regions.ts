export type Region = {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  focalPoint?: string;
};

export const regions: Region[] = [
  {
    slug: "everest-region",
    name: "Everest Region",
    eyebrow: "Eastern Himalayas",
    description:
      "A remarkable landscape of immense peaks, glacial valleys, and mountain communities. Ask the team which experiences are currently available.",
    image:
      "https://images.unsplash.com/photo-1603787663416-88d33de66699?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Snow-covered Himalayan peaks beneath a clear sky",
    imageCredit: "Unsplash",
    focalPoint: "50% 48%",
  },
  {
    slug: "annapurna-region",
    name: "Annapurna Region",
    eyebrow: "Central Himalayas",
    description:
      "A dramatic range of summits and deep valleys. Explore the region and enquire about the services the company can currently arrange.",
    image:
      "https://images.unsplash.com/photo-1548588627-f978862b85e1?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Rugged, snow-covered Himalayan peaks near Ghandruk, Nepal",
    imageCredit: "Unsplash",
    focalPoint: "48% 50%",
  },
  {
    slug: "langtang-region",
    name: "Langtang Region",
    eyebrow: "North of Kathmandu",
    description:
      "An evocative Himalayan valley framed by rugged ridgelines. Contact the team to confirm whether a suitable flight experience is offered.",
    image:
      "https://images.unsplash.com/photo-1604153352266-ac3a5fc876a5?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Snow-capped Himalayan mountain range under a deep blue sky",
    imageCredit: "Unsplash",
    focalPoint: "50% 54%",
  },
];

export const aircraftPhoto = {
  src: "https://images.unsplash.com/photo-1794650140644-39e74c74711f?auto=format&fit=crop&w=1800&q=85",
  alt: "A yellow helicopter parked on a rocky mountain slope in Nepal",
  credit: "Harsh Khandelwal / Unsplash",
  source:
    "https://unsplash.com/photos/yellow-helicopter-on-rocky-mountain-slope-CzKLwZyxAE4",
};
