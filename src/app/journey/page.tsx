import type { Metadata } from "next";
import { Journey } from "@/components/sections/Journey";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Education & Background | Sushant Kushwaha (Rahul Kushwaha / @stayrahul)",
  description:
    "Complete academic credentials of Sushant Kushwaha (formerly Rahul Kushwaha, @stayrahul): BCSIT at Quest International College, +2 Science at CCRC Kathmandu, and SEE at Adhunik Hetauda.",
  alternates: {
    canonical: "https://www.rahul.rest/journey",
  },
  keywords: [
    "Sushant Kushwaha education",
    "Rahul Kushwaha education",
    "stayrahul education",
    "Sushant Kushwaha background",
    "Rahul Kushwaha background",
    "Quest International College BCSIT",
    "Quest College Gwarko Lalitpur",
    "CCRC Kathmandu",
    "Capital College and Research Centre",
    "Adhunik Rastriya Secondary School Hetauda",
    "Nepal developer qualifications"
  ],
};

export default function JourneyPage() {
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
              Education &amp; Experience
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-xl">
              Academic credentials from Hetauda and Kathmandu to BCSIT at Quest International College, Lalitpur, alongside software engineering milestones.
            </p>
          </div>
        </div>
      </section>

      {/* Journey Full View */}
      <Journey isSpotlight={false} />

      <Footer />
    </main>
  );
}
