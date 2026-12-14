import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WorksSection from "@/components/WorksSection";
import PriceSection from "@/components/PriceSection";
import ContactCtaSection from "@/components/ContactCtaSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <HeroSection />
      <WorksSection />
      <PriceSection />
      <ContactCtaSection />
    </main>
  );
}
