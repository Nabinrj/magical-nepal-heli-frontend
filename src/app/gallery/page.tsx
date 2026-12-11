import Image from "next/image";
import InnerPageHero from "@/components/inner-page-hero";
import { aircraftPhoto, regions } from "@/data/regions";

export const metadata = {
  title: "Gallery",
  description: "A visual introduction to Nepal's Himalayan landscapes.",
};

const galleryItems = [
  { src: regions[0].image, alt: regions[0].imageAlt, label: "Himalayan landscapes", credit: "Unsplash" },
  { src: aircraftPhoto.src, alt: aircraftPhoto.alt, label: "Helicopter in the Himalayas", credit: aircraftPhoto.credit },
  { src: regions[1].image, alt: regions[1].imageAlt, label: "Mountain panoramas", credit: "Unsplash" },
  { src: regions[2].image, alt: regions[2].imageAlt, label: "High mountain valleys", credit: "Unsplash" },
];

export default function GalleryPage() {
  return (
    <main>
      <InnerPageHero
        eyebrow="GALLERY"
        title="A closer look at Nepal’s remarkable landscapes."
        description="An editorial collection of Himalayan imagery. Production photographs should be supplied or approved by the client before launch."
        image={regions[1].image}
        imageAlt={regions[1].imageAlt}
      />
      <section className="section-pad interior-content-section">
        <div className="page-container">
          <div className="interior-intro">
            <span className="eyebrow">VISUAL JOURNAL</span>
            <h2>Landscapes that stay <em>with you.</em></h2>
            <p>These temporary images establish the gallery layout. Replace them with approved company photography and record the source and permission for every image.</p>
          </div>
          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <figure className={`gallery-item gallery-item-${index + 1}`} key={item.src}>
                <div className="gallery-image-wrap">
                  <Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 50vw" />
                </div>
                <figcaption><span>{item.label}</span><small>{item.credit}</small></figcaption>
              </figure>
            ))}
          </div>
          <p className="content-status-note">The helicopter photograph is a third-party editorial image and does not depict a confirmed Nepal Heli Services aircraft.</p>
        </div>
      </section>
    </main>
  );
}
