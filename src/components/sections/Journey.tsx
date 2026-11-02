"use client";

import { educationData, journeyMilestones } from "@/data/portfolioData";
import { GraduationCap, Briefcase, MapPin, ArrowUpRight } from "lucide-react";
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
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
              {isSpotlight ? "Education & Background" : "Education & Career Roadmap"}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Academic credentials from Hetauda and Kathmandu to BCSIT in Lalitpur, paired with software engineering work.
            </p>
          </div>

          {isSpotlight && (
            <Link
              href="/journey"
              className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-1 font-mono tracking-wide"
            >
              <span>Full trajectory</span>
              <ArrowUpRight size={13} />
            </Link>
          )}
        </div>

        {/* Education Timeline */}
        <div className="space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap size={15} className="text-zinc-400" />
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
              Academic Qualifications
            </h3>
          </div>

          <div className="space-y-4">
            {educationData.map((edu) => (
              <div 
                key={edu.id} 
                className="clean-card p-5 sm:p-6 hover:border-white/[0.2] transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                  <div className="flex items-center gap-2">
                    {edu.institutionUrl ? (
                      <a
                        href={edu.institutionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base sm:text-lg font-semibold text-zinc-100 hover:text-white transition-colors flex items-center gap-1.5"
                      >
                        <span>{edu.institution}</span>
                        <ArrowUpRight size={14} className="text-zinc-500" />
                      </a>
                    ) : (
                      <span className="text-base sm:text-lg font-semibold text-zinc-100">
                        {edu.institution}
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-zinc-400 font-mono">
                    {edu.period}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400 mb-3.5">
                  <span className="text-zinc-200 font-medium">{edu.degree}</span>
                  <span className="text-zinc-600">•</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={11} className="text-zinc-500" />
                    {edu.location}
                  </span>
                  <span className="text-zinc-600">•</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    {edu.status}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light mb-4">
                  {edu.description}
                </p>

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

          {/* Career & Ventures Section if on full page */}
          {!isSpotlight && (
            <div className="pt-10 space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <Briefcase size={15} className="text-zinc-400" />
                <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                  Engineering &amp; Client Work
                </h3>
              </div>

              <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
                {journeyMilestones.map((item) => (
                  <div key={item.id} className="py-6 first:pt-4 last:pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                      <span className="text-base font-semibold text-zinc-100">
                        {item.role}
                      </span>
                      <span className="text-xs text-zinc-400 font-mono">
                        {item.period}
                      </span>
                    </div>

                    <p className="text-xs font-mono text-zinc-400 mb-3">
                      {item.companyOrFocus}
                    </p>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light mb-3">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded text-[10.5px] font-mono bg-zinc-900 border border-white/[0.06] text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
