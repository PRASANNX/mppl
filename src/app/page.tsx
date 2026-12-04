import Navbar from "@/components/mppl/Navbar";
import HeroSection from "@/components/mppl/HeroSection";
import StatsBar from "@/components/mppl/StatsBar";
import AuctionSection from "@/components/mppl/AuctionSection";
import TeamsSection from "@/components/mppl/TeamsSection";
import Leg2WinnersSection from "@/components/mppl/Leg2WinnersSection";
import AboutSection from "@/components/mppl/AboutSection";
import FounderSection from "@/components/mppl/FounderSection";
import QualifyingSection from "@/components/mppl/QualifyingSection";
import CategoriesSection from "@/components/mppl/CategoriesSection";
import PrizePoolSection from "@/components/mppl/PrizePoolSection";
import SponsorsSection from "@/components/mppl/SponsorsSection";
import VisionSection from "@/components/mppl/VisionSection";
import CTASection from "@/components/mppl/CTASection";
import FAQSection from "@/components/mppl/FAQSection";
import Footer from "@/components/mppl/Footer";

export default function HomePage() {
  return (
    <div className="bg-deep-court min-h-screen text-net-white flex flex-col w-full overflow-hidden">
      <Navbar />
      <main className="flex-1 flex flex-col w-full">
        <HeroSection />
        <StatsBar />
        <AuctionSection />
        <TeamsSection />
        <AboutSection />
        <FounderSection />
        <QualifyingSection />
        <Leg2WinnersSection />
        <CategoriesSection />
        <PrizePoolSection />
        <SponsorsSection />
        <VisionSection />
        <CTASection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}