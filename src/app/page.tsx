import Hero from "@/components/hero";
import {
  AircraftSection,
  ApproachSection,
  ClosingSection,
  DestinationsSection,
  EnquirySection,
  IntroSection,
} from "@/components/home-sections";

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <IntroSection />
      <DestinationsSection />
      <AircraftSection />
      <ApproachSection />
      <EnquirySection />
      <ClosingSection />
    </main>
  );
}
