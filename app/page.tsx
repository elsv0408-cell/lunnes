import HeroSection from "@/components/sections/hero";
import FeaturesSection from "@/components/sections/features";
import StatsSection from "@/components/sections/stats";
import CtaSection from "@/components/sections/cta";

export const metadata = {
  title: "홈",
};

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <StatsSection />
      <CtaSection />
    </div>
  );
}
