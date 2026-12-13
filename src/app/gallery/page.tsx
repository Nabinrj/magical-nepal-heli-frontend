import Image from "next/image";
import InnerHero from "@/components/inner-hero";
import { destinations, editorialImages } from "@/data/platform";

export const metadata = {
  title: "Nepal Travel Gallery",
  description: "A visual introduction to Nepal's mountains, heritage, lakes, and wildlife destinations.",
};

const gallery = [
  { image: editorialImages.hero, label: "Himalayan peaks at first light" },
  { image: editorialImages.kathmandu, label: "Culture and heritage in Kathmandu" },
  { image: editorialImages.pokhara, label: "A quiet moment beside Phewa Lake" },
  { image: editorialImages.chitwan, label: "Wildlife and nature in Chitwan" },
  { image: editorialImages.annapurnaAerial, label: "Mountain landscapes in Nepal" },
];

export default function GalleryPage() {
  return (
    <main id="main-content">
      <InnerHero
        eyebrow="TRAVEL GALLERY"
        title="A glimpse of the places that stay with you."
        description="Explore a visual introduction to Nepal's mountain landscapes, living heritage, lakes, and natural environments."
        image={editorialImages.hero}
      />
      <section className="section-pad interior-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">VISUAL JOURNAL</span>
            <h2>Landscape. Culture.<br /><em>Perspective.</em></h2>
            <p>Photographs help introduce a place, but they cannot guarantee the weather, view, accommodation, wildlife sighting, or conditions you will experience on a particular date.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((item) => (
              <figure className="gallery-tile" key={item.image.source}>
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
                <span>{item.label}</span>
              </figure>
            ))}
          </div>
          <p className="content-disclaimer">Image source and photographer details are maintained in the repository's image source register. Replace editorial stock imagery with client-owned photographs where available and authorized.</p>
        </div>
      </section>
    </main>
  );
}
