import { HeroSection } from "@/components/sections/HeroSection";
import { IntroductionSection } from "@/components/sections/IntroductionSection";
import { SectorsSection } from "@/components/sections/SectorsSection";
import { GovernanceSection } from "@/components/sections/GovernanceSection";
import { ValuePropositionSection } from "@/components/sections/ValuePropositionSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <SectorsSection />
      <GovernanceSection />
      <ValuePropositionSection />
      <ContactSection />
    </>
  );
}
