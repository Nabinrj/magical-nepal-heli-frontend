import Hero from "@/components/hero";
import {
  AircraftShowcase,
  CategorySection,
  ClosingSection,
  DirectorySection,
  EditorialSection,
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
      <AircraftShowcase />
      <EditorialSection />
      <DirectorySection />
      <ClosingSection />
    </main>
  );
}
