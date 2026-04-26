import Header from "@/components/ui/Header";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import PopularPlans from "@/components/home/PopularPlans";
import TrustSection from "@/components/home/TrustSection";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      <Hero />
      <Features />
      <PopularPlans />
      <TrustSection />
      
      {/* Spacer for bottom nav */}
      <div className="h-10" />
    </main>
  );
}
