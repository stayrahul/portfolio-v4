"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { navItems, selfData } from "@/data/portfolioData";
import { ResumeModal } from "./ResumeModal";

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#09090b]/80 backdrop-blur-md border-b border-white/[0.06] transition-colors">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between">
          {/* Logo / Name */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
          >
            <div className="h-6 w-6 rounded-md bg-white/[0.06] border border-white/10 flex items-center justify-center text-[11px] font-mono font-bold text-zinc-200 group-hover:border-white/30 group-hover:text-white transition-all">
              SK
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-semibold text-zinc-100 group-hover:text-white transition-colors tracking-tight">
                Sushant Kushwaha
              </span>
              <span className="text-[11px] text-zinc-500 font-mono hidden sm:inline">
                (Rahul) • @stayrahul
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors tracking-wide"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <a
              href={selfData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-zinc-400 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <FaGithub size={15} />
            </a>
            <a
              href={selfData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-zinc-400 hover:text-white transition-colors hidden sm:block"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={15} />
            </a>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="btn-secondary text-xs py-1.5 px-3 rounded-md"
            >
              <FileText size={13} />
              <span>Resume</span>
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-zinc-400 hover:text-white md:hidden"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-white/[0.08] bg-[#09090b] px-5 py-4 space-y-3">
            <nav className="flex flex-col space-y-2">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm text-zinc-300 hover:text-white py-1"
              >
                Home
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.link}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm text-zinc-300 hover:text-white py-1"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between">
              <span className="text-xs text-zinc-500 font-mono">Available for projects</span>
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs text-zinc-200 hover:text-white flex items-center gap-1 font-medium"
              >
                <span>Get in touch</span>
                <ArrowUpRight size={12} />
              </Link>
            </div>
          </div>
        )}
      </header>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
};
