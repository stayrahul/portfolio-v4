"use client";

import { selfData } from "@/data/portfolioData";
import { FaGithub, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { Mail } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  return (
    <footer className="py-10 border-t border-white/[0.06] text-xs text-zinc-500">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Brand & Copy */}
        <div className="flex flex-wrap items-center gap-2">
          <Link href="/" className="text-zinc-200 hover:text-white font-medium transition-colors">
            Sushant Kushwaha
          </Link>
          <span className="text-zinc-500 font-mono text-[11px]">(formerly Rahul • @stayrahul)</span>
          <span>•</span>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4 text-zinc-400">
          <a
            href={selfData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={14} />
          </a>
          <a
            href={selfData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={14} />
          </a>
          <a
            href={selfData.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="Twitter"
          >
            <FaTwitter size={14} />
          </a>
          <a
            href={selfData.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="WhatsApp"
          >
            <FaWhatsapp size={14} />
          </a>
          <a
            href={`mailto:${selfData.email}`}
            className="hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
};
