import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import Link from "next/link";
import { ArrowLeft, FolderGit2 } from "lucide-react";
import { projectsData } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Projects & Engineering Archive | Sushant Kushwaha (Rahul Kushwaha / @stayrahul)",
  description:
    "Explore 16+ commercial platforms, civic systems, developer tools, and portfolio architectures built by Sushant Kushwaha (formerly Rahul Kushwaha, @stayrahul).",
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
  const activeCount = projectsData.filter((p) => p.status?.includes("Active")).length;

  return (
    <main className="min-h-screen bg-[#050507] text-zinc-100 selection:bg-zinc-800 selection:text-white pt-14">
      <ScrollProgress />
      <Navbar />

      {/* Header */}
      <section className="pt-16 pb-8 border-b border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-2 mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={13} />
              <span>Back to overview</span>
            </Link>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white font-display">
              Projects &amp; Archive
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-xl">
              A comprehensive catalog of commercial applications, civic tech solutions, developer tools, and portfolio experiments.
            </p>
          </div>

          <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/[0.06] text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-1.5">
              <FolderGit2 size={13} className="text-zinc-500" />
              <span>Total: {projectsData.length} projects</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{activeCount} active builds</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <Projects isFeaturedOnly={false} />

      <Footer />
    </main>
  );
}
