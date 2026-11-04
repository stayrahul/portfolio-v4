"use client";

import { selfData } from "@/data/portfolioData";
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { Mail, ArrowUp } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-white/[0.06] text-xs text-zinc-500">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand & Identity */}
          <div className="flex flex-wrap items-center gap-2 text-center sm:text-left">
            <Link href="/" className="text-zinc-200 hover:text-white font-medium transition-colors font-display">
              Sushant Kushwaha
            </Link>
            <span className="text-zinc-500 font-mono text-[11px]">(formerly Rahul • @stayrahul)</span>
            <span>•</span>
            <span className="text-zinc-500 font-mono">&copy; {new Date().getFullYear()}</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-zinc-400">
            <a
              href={selfData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={15} />
            </a>
            <a
              href={selfData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={15} />
            </a>
            <a
              href={selfData.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label="Twitter / X"
            >
              <FaTwitter size={15} />
            </a>
            <a
              href={selfData.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-lg hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={15} />
            </a>
            <a
              href={`mailto:${selfData.email}`}
              className="p-1.5 rounded-lg hover:text-white hover:bg-white/[0.06] transition-colors"
              aria-label="Email"
            >
              <Mail size={15} />
            </a>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-white hover:bg-white/[0.06] transition-colors ml-2"
              aria-label="Scroll to top"
              title="Back to top"
            >
              <ArrowUp size={15} />
            </button>
          </div>
        </div>

        {/* System & Architecture Attribution */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 border-t border-white/[0.04] text-[11px] font-mono text-zinc-600">
          <div>
            Gwarko, Lalitpur &amp; Kathmandu, Nepal • Quest International College (BCSIT)
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/70" />
            <span>Next.js 16 • Turbopack • Gravitas Engine</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
