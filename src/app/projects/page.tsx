import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Projects Archive",
  description:
    "Explore 15+ web apps, civic portals, and client projects built by Sushant Kushwaha (Rahul Kushwaha / @stayrahul) with Next.js and TypeScript.",
  alternates: {
    canonical: "https://www.rahul.rest/projects",
  },
  keywords: [
    "Sushant Kushwaha projects",
    "Rahul Kushwaha projects",
    "stayrahul projects",
    "Sushant Kushwaha developer",
    "Rahul Kushwaha developer",
    "Code-Create-Inspire Sushant",
    "Simraungadh App",
    "Hostel Management App",
    "Face ID for Mac",
    "PocketOps",
    "Ice & Fire Cafe Simraungadh",
    "Full-Stack Next.js projects Nepal"
  ],
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        eyebrow="Work"
        title="Everything I've built"
        description="Client sites, personal tools, experiments and every version of this portfolio — newest first."
      />
      <Projects />
      <Footer />
    </main>
  );
}
