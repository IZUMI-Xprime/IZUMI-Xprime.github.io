import { Hero } from "@/components/hero/Hero";
import { WorkIndex } from "@/components/projects/WorkIndex";
import { ShowcaseReel } from "@/components/projects/ShowcaseReel";
import { EngineeringLedger } from "@/components/background/EngineeringLedger";
import { ContactSection } from "@/components/contact/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkIndex />
      <ShowcaseReel />
      <EngineeringLedger />
      <ContactSection />
    </>
  );
}
