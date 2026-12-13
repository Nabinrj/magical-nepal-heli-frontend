import Hero from "@/components/hero";
import {
  AircraftShowcase,
  CategorySection,
  ClosingSection,
  DestinationShowcase,
  DirectorySection,
  EditorialSection,
  GalleryStrip,
  HomeIntro,
  JourneySection,
} from "@/components/platform-sections";

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <JourneySection />
      <HomeIntro />
      <CategorySection />
      <DestinationShowcase />
      <AircraftShowcase />
      <EditorialSection />
      <GalleryStrip />
      <DirectorySection />
      <ClosingSection />
    </main>
  );
}
