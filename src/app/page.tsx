import { Hero } from "@/components/sections/Hero";
import { StatsBento } from "@/components/sections/StatsBento";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Journey } from "@/components/sections/Journey";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050507] text-zinc-100 selection:bg-zinc-800 selection:text-white">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <StatsBento />
      <Projects isFeaturedOnly={true} />
      <Skills />
      <Journey isSpotlight={true} />
      <Testimonials />
      <Contact isSimpleCTA={true} />
      <Footer />
    </main>
  );
}
