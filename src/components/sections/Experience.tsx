"use client";

import { experienceData, selfData } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export const Experience = () => {
  return (
    <section id="experience" className="py-16 md:py-24 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
              Core Competencies
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              Key domains across web engineering, interface architecture, and client solutions.
            </p>
          </div>

          <a
            href={selfData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-xs"
          >
            <FaGithub size={13} />
            <span>GitHub Profile</span>
            <ArrowUpRight size={12} />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {experienceData.map((exp) => (
            <div
              key={exp.id}
              className="clean-card p-4 flex flex-col justify-between min-h-[90px]"
            >
              <span className="text-[10px] font-mono text-zinc-500 mb-2">
                0{exp.id}
              </span>
              <h3 className="text-xs sm:text-sm font-medium text-zinc-200">
                {exp.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
