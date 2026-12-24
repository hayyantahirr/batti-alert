import HeroSection from "@/components/homepage/HeroSection";
import LiveTicker from "@/components/homepage/LiveTicker";
import FeaturesSection from "@/components/homepage/FeaturesSection";
import TariffSnapshotSection from "@/components/homepage/TariffSnapshotSection";
import HowItWorksSection from "@/components/homepage/HowItWorksSection";
import CtaSection from "@/components/homepage/CtaSection";

export default function Home() {
  return (
    <div className="bg-white text-zinc-950">
      <HeroSection />
      <LiveTicker />
      <FeaturesSection />
      <TariffSnapshotSection />
      <HowItWorksSection />
      <CtaSection />
    </div>
  );
}
