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
      <header className="sticky top-3.5 z-50 max-w-4xl mx-auto px-4 transition-all">
        <div className="h-12 px-3 sm:px-4 rounded-full bg-[#0c0c10]/80 backdrop-blur-xl border border-white/[0.09] shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.1)] flex items-center justify-between">
          {/* Logo / Name */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
          >
            <div className="h-6 w-6 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center text-[10px] font-mono font-bold text-zinc-100 group-hover:border-white/40 group-hover:bg-white/15 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">
              SK
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs sm:text-sm font-semibold text-zinc-100 group-hover:text-white transition-colors tracking-tight">
                Sushant Kushwaha
              </span>
              <span className="text-[10px] text-zinc-500 font-mono hidden md:inline">
                (Rahul) • @stayrahul
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.05] p-1 rounded-full shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className="text-xs text-zinc-400 hover:text-white px-3 py-1 rounded-full hover:bg-white/[0.06] transition-all tracking-wide"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <a
              href={selfData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-zinc-400 hover:text-white transition-colors rounded-full hover:bg-white/[0.06]"
              aria-label="GitHub Profile"
            >
              <FaGithub size={14} />
            </a>
            <a
              href={selfData.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-zinc-400 hover:text-white transition-colors hidden sm:block rounded-full hover:bg-white/[0.06]"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={14} />
            </a>

            <button
              onClick={() => setIsResumeOpen(true)}
              className="btn-secondary text-[11px] py-1 px-2.5 rounded-full"
            >
              <FileText size={12} />
              <span>Resume</span>
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-zinc-400 hover:text-white md:hidden rounded-full hover:bg-white/[0.06]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 rounded-2xl border border-white/[0.1] bg-[#0c0c10]/95 backdrop-blur-2xl p-4 shadow-2xl space-y-3">
            <nav className="flex flex-col space-y-1">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs text-zinc-300 hover:text-white py-1.5 px-2 rounded-lg hover:bg-white/[0.05]"
              >
                Home
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.link}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs text-zinc-300 hover:text-white py-1.5 px-2 rounded-lg hover:bg-white/[0.05]"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between">
              <span className="text-[11px] text-zinc-500 font-mono">Available for projects</span>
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
