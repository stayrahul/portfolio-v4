import type { Metadata } from "next";
import { Journey } from "@/components/sections/Journey";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Education & Journey",
  description:
    "Academic background of Sushant Kushwaha (Rahul Kushwaha / @stayrahul): BCSIT at Quest College Lalitpur, +2 Science at CCRC, and SEE in Hetauda.",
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
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        eyebrow="Education"
        title="Where I've studied"
        description="From school in Hetauda to +2 Science in Kathmandu, and now a bachelor's in CS & IT in Lalitpur."
      />
      <Journey />
      <Footer />
    </main>
  );
}
