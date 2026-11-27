import Hero from "@/components/home/Hero";
import { Overview, Stats, AgencyReward, Features, About } from "@/components/home/Sections";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0a0322] text-white">
      <Hero />
      <Overview />
      <Stats />
      <AgencyReward />
      <Features />
      <About />
      <Footer />
    </main>
  );
}
