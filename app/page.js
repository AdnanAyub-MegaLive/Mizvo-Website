import Hero from "@/components/home/Hero";
import { Overview, Marquee, Features, About, DownloadCTA } from "@/components/home/Showcase";
import { AgencyReward } from "@/components/home/Sections";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#070826] text-white">
      <Hero />
      <Overview />
      <Marquee />
      <Features />
      <AgencyReward />
      <About />
      <DownloadCTA />
      <Footer />
    </main>
  );
}
