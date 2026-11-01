import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Inquiries | Sushant Kushwaha (Rahul Kushwaha / @stayrahul)",
  description:
    "Direct communication channels for Sushant Kushwaha (formerly Rahul Kushwaha, @stayrahul). Inquire about web projects, full-stack engineering contracts, or technical consulting.",
  alternates: {
    canonical: "https://www.rahul.rest/contact",
  },
  keywords: [
    "Contact Sushant Kushwaha",
    "Contact Rahul Kushwaha",
    "Hire Sushant Kushwaha",
    "Hire Rahul Kushwaha",
    "stayrahul email",
    "stayrahul whatsapp",
    "Sushant Kushwaha phone",
    "Rahul Kushwaha contact number",
    "Full-stack developer Nepal contact",
    "hire Next.js developer Nepal"
  ],
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-zinc-800 selection:text-white pt-14">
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
              Get in Touch
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 font-light max-w-xl">
              Have an idea, project, or role to discuss? Send a direct note below or reach out via email or WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <Contact isSimpleCTA={false} />

      <Footer />
    </main>
  );
}
