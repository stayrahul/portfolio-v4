"use client";

import { educationData } from "@/data/portfolioData";
import { MapPin, ArrowUpRight, Calendar } from "lucide-react";
import Link from "next/link";

interface JourneyProps {
  isSpotlight?: boolean;
}

export const Journey = ({ isSpotlight = false }: JourneyProps) => {
  return (
    <section id="journey" className="py-16 md:py-24 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-400 mb-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <span>Academic Roadmap</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
              {isSpotlight ? "Education & Academic Roots" : "Academic Qualifications & Journey"}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Verified educational background from Makwanpur and Kathmandu to BCSIT in Lalitpur.
            </p>
          </div>

          {isSpotlight && (
            <Link
              href="/journey"
              className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 font-mono tracking-wide py-1"
            >
              <span>Full trajectory</span>
              <ArrowUpRight size={13} />
            </Link>
          )}
        </div>

        {/* Education Timeline Cards */}
        <div className="space-y-4">
          {educationData.map((edu, index) => (
            <div 
              key={edu.id} 
              className="clean-card p-5 sm:p-6 hover:border-white/[0.22] transition-all duration-300 relative overflow-hidden"
            >
              {/* Top Accent Pill */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 font-mono text-xs font-bold shrink-0">
                    0{index + 1}
                  </div>
                  {edu.institutionUrl ? (
                    <a
                      href={edu.institutionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base sm:text-lg font-semibold text-zinc-100 hover:text-white transition-colors flex items-center gap-1.5 group"
                    >
                      <span>{edu.institution}</span>
                      <ArrowUpRight size={14} className="text-zinc-500 group-hover:text-white transition-colors" />
                    </a>
                  ) : (
                    <span className="text-base sm:text-lg font-semibold text-zinc-100">
                      {edu.institution}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-zinc-400 font-mono">
                  <Calendar size={12} className="text-zinc-500" />
                  <span>{edu.period}</span>
                </div>
              </div>

              {/* Degree, Location, Status */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400 mb-3.5">
                <span className="text-zinc-200 font-medium">{edu.degree}</span>
                <span className="text-zinc-600">•</span>
                <span className="flex items-center gap-1 text-zinc-400">
                  <MapPin size={11} className="text-zinc-500" />
                  {edu.location}
                </span>
                <span className="text-zinc-600">•</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  {edu.status}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light mb-4">
                {edu.description}
              </p>

              {/* Skills / Topics */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                {edu.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-white/[0.03] border border-white/[0.06] text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
