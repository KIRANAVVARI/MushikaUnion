import Hero from "@/components/Hero";
import OurJourney from "@/components/OurJourney";
import Memories from "@/components/Memories";
import Values from "@/components/Values";
import Countdown from "@/components/Countdown";
import GalleryPreview from "@/components/GalleryPreview";
import FestivalHighlights from "@/components/FestivalHighlights";

export default function Home() {
  return (
    <main>
      <Hero />
      <Countdown />
      <OurJourney />
      <Memories />
      <Values />
      <GalleryPreview />
      <FestivalHighlights />
    </main>
  );
}