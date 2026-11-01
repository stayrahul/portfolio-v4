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
    <section id="home" className="pt-32 pb-16 md:pt-40 md:pb-24 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col-reverse md:flex-row md:items-start justify-between gap-8 md:gap-12">
          {/* Main Info */}
          <div className="flex-1 space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Available for projects &amp; engineering roles</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white font-display">
                Rahul Kushwaha
              </h1>
              <p className="text-base sm:text-lg text-zinc-400 font-normal">
                Full-stack developer &amp; computer science undergraduate based in Nepal.
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl font-light">
              I build web applications, design systems, and practical digital products. Currently studying BCSIT at Quest International College, with a focus on React, Next.js, TypeScript, and clean software architecture. Active collaborator with developers including Sushant Kushwaha on production web platforms.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/projects"
                className="btn-primary text-xs sm:text-sm"
              >
                <span>View projects</span>
                <ArrowUpRight size={14} />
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
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-zinc-400 border-t border-white/[0.06]">
              <div className="flex items-center gap-1.5">
                <MapPin size={13} className="text-zinc-500" />
                <span>Lalitpur &amp; Kathmandu, Nepal</span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={selfData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <FaGithub size={13} />
                  <span>GitHub</span>
                </a>
                <a
                  href={selfData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <FaLinkedin size={13} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={selfData.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <FaTwitter size={13} />
                  <span>Twitter</span>
                </a>
                <a
                  href={`mailto:${selfData.email}`}
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <Mail size={13} />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Portrait Photo */}
          <div className="shrink-0">
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-2xl overflow-hidden border border-white/[0.1] bg-zinc-900 shadow-lg">
              <Image
                src="/profile.png"
                alt={selfData.name}
                fill
                priority
                sizes="(max-width: 768px) 128px, 144px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </section>
  );
};
