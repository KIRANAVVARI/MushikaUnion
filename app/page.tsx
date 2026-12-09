import Hero from "@/components/Hero";
import OurJourney from "@/components/OurJourney";
import Memories from "@/components/Memories";
import Values from "@/components/Values";
import Countdown from "@/components/Countdown";
import GalleryPreview from "@/components/GalleryPreview";
import FestivalActivities from "@/components/FestivalActivities";
import FestivalSchedule from "@/components/FestivalSchedule";
import DonateSection from "@/components/DonateSection";
import CommunitySection from "@/components/CommunitySection";

export default function Home() {
  return (
    <main>
      <Hero />
      <Countdown />
      <FestivalActivities />
      <FestivalSchedule />
      <OurJourney />
      <CommunitySection />
      <Memories />
      <Values />
      {/* <GalleryPreview /> */}
      <DonateSection />
    </main>
  );
}