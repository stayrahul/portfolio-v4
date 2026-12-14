import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { PageHeader } from "@/components/ui/PageHeader";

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
    <main className="min-h-screen">
      <Navbar />
      <PageHeader
        eyebrow="Contact"
        title="Say hello"
        description="Internships, freelance work, or a question about something I built — I usually reply within a day."
      />
      <Contact />
      <Footer />
    </main>
  );
}
