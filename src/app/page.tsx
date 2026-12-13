import Hero from "@/components/hero";
import {
  ClosingSection,
  FeaturedPackages,
  HomeIntro,
  EditorialSection,
  TravelCategories,
  TrustSection,
} from "@/components/platform-sections";
import JourneySection from "@/components/scroll-story";

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <JourneySection />
      <HomeIntro />
      <TravelCategories />
      <FeaturedPackages />
      <TrustSection />
      <EditorialSection />
      <ClosingSection />
    </main>
  );
}
