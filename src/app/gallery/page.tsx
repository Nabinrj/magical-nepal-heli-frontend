import Image from "next/image";
import InnerHero from "@/components/inner-hero";
import { editorialImages } from "@/data/platform";

export const metadata = {
  title: "Himalayan Gallery",
  description: "Editorial photographs of Himalayan landscapes and helicopter travel in Nepal.",
};

const gallery = [
  { image: editorialImages.hero, label: "Himalayan peaks at sunrise" },
  { image: editorialImages.helicopterFlight, label: "Helicopter flight above the mountains" },
  { image: editorialImages.helicopterOnMountain, label: "Helicopter photographed at a mountain location" },
  { image: editorialImages.mountainAerial, label: "Aerial view of Nepal's Himalayan range" },
];

export default function GalleryPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="GALLERY"
        title="The mountains, in their own words."
        description="An editorial image collection celebrating Nepal's Himalayan landscapes and helicopter travel."
        image={editorialImages.hero}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">VISUAL JOURNAL</span>
            <h2>Scale. Light.<br /><em>Perspective.</em></h2>
            <p>These images are licensed editorial photographs. They do not represent a specific operator&apos;s fleet, route, customer, or current service.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item) => (
              <figure className="gallery-tile" key={item.image.source}>
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
                <span>{item.label}</span>
              </figure>
            ))}
          </div>
          <p className="content-disclaimer">Image credits are recorded in the repository&apos;s image source register.</p>
        </div>
      </section>
    </main>
  );
}
