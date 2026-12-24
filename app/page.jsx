import HeroSection from "@/components/homepage/HeroSection";
import LiveTicker from "@/components/homepage/LiveTicker";
import FeaturesSection from "@/components/homepage/FeaturesSection";
import HowItWorksSection from "@/components/homepage/HowItWorksSection";
import CtaSection from "@/components/homepage/CtaSection";

export default function Home() {
  return (
    <div className="bg-white text-zinc-900">
      <HeroSection />
      <LiveTicker />
      <FeaturesSection />
      <HowItWorksSection />
      <CtaSection />
    </div>
  );
}
