"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { useState } from "react";
import { selfData } from "@/data/portfolioData";
import { ResumeModal } from "../ui/ResumeModal";

export const Hero = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <section id="home" className="relative pt-20 pb-14 md:pt-28 md:pb-20 overflow-hidden">
      {/* Subtle Ambient Backlight */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[340px] bg-gradient-to-b from-indigo-500/10 via-sky-500/5 to-transparent blur-3xl rounded-full opacity-60 -z-10" 
      />

      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col-reverse md:flex-row md:items-start justify-between gap-8 md:gap-12">
          {/* Main Info */}
          <div className="flex-1 space-y-6">
            {/* Live Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-500/[0.08] border border-emerald-500/20 text-emerald-400 text-xs font-mono shadow-[inset_0_1px_0_rgba(16,185,129,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for engineering contracts &amp; full-time roles</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent font-display">
                Sushant Kushwaha
              </h1>

              {/* Alias & Identity Tagline */}
              <div className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-400 font-mono px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <span className="text-zinc-300">formerly <strong className="text-white font-semibold">Rahul Kushwaha</strong></span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-200">@stayrahul</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400 flex items-center gap-1">
                  <MapPin size={11} className="text-zinc-500" />
                  Kathmandu &amp; Lalitpur, Nepal
                </span>
              </div>

              <p className="text-base sm:text-lg text-zinc-200 font-medium pt-1">
                Full-Stack Software Engineer &amp; Product Architect
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl font-light">
              I architect resilient web applications, distributed APIs, and thoughtful digital interfaces. Currently pursuing BCSIT at <strong>Quest International College</strong> (Pokhara University) with a core focus on Next.js, TypeScript, PostgreSQL, and scalable systems.
            </p>

            {/* Education Roadmap Badge */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 font-mono bg-white/[0.025] border border-white/[0.07] rounded-xl p-3 max-w-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <span className="text-zinc-200 font-medium">Academics:</span>
              <span className="text-zinc-300 font-semibold">Quest College (BCSIT)</span>
              <span className="text-zinc-600">→</span>
              <span className="text-zinc-400">CCRC (+2 Science)</span>
              <span className="text-zinc-600">→</span>
              <span className="text-zinc-400">Adhunik (SEE)</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="btn-primary text-xs sm:text-sm"
              >
                <span>View 16+ Production Builds</span>
                <ArrowUpRight size={14} />
              </Link>

              <Link
                href="/journey"
                className="btn-secondary text-xs sm:text-sm"
              >
                <span>Education &amp; Journey</span>
              </Link>

              <Link
                href="/contact"
                className="btn-secondary text-xs sm:text-sm"
              >
                <span>Get in touch</span>
              </Link>

              <button
                onClick={() => setIsResumeOpen(true)}
                className="btn-secondary text-xs sm:text-sm"
              >
                <FileText size={14} />
                <span>Resume</span>
              </button>
            </div>

            {/* Social & Meta Details */}
            <div className="flex flex-wrap items-center gap-5 pt-4 text-xs text-zinc-400 border-t border-white/[0.06]">
              <a
                href={selfData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1.5"
              >
                <FaGithub size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={selfData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1.5"
              >
                <FaLinkedin size={14} />
                <span>LinkedIn</span>
              </a>
              <a
                href={selfData.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1.5"
              >
                <FaTwitter size={14} />
                <span>Twitter / X</span>
              </a>
              <a
                href={`mailto:${selfData.email}`}
                className="hover:text-white transition-colors flex items-center gap-1.5"
              >
                <Mail size={14} />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Portrait Photo */}
          <div className="shrink-0">
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-2xl overflow-hidden p-1 bg-gradient-to-b from-white/15 via-white/5 to-transparent border border-white/[0.1] shadow-2xl">
              <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-zinc-900">
                <Image
                  src="/profile.png"
                  alt={selfData.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 144px, 160px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
};
