"use client";

import { Code2, Layers, Cpu } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend & Architecture",
    icon: Code2,
    description: "Building responsive, accessible, and fast web applications.",
    skills: ["React.js", "Next.js (App Router)", "TypeScript", "JavaScript", "HTML5 & Semantic Markup", "CSS3 / Modern CSS", "State Management"]
  },
  {
    title: "Interface & Design",
    icon: Layers,
    description: "Crafting intentional design systems, fluid motion, and clean layouts.",
    skills: ["Tailwind CSS", "Framer Motion", "Figma", "Design Systems", "Responsive Layouts", "Accessibility (a11y)", "Micro-interactions"]
  },
  {
    title: "Backend & Systems",
    icon: Cpu,
    description: "APIs, databases, and deployment pipelines.",
    skills: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "RESTful APIs", "Git & GitHub", "Vercel & Turbopack"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-16 md:py-24 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
            Technical Stack &amp; Focus
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Technologies, libraries, and design workflows I use to build production software.
          </p>
        </div>

        {/* 3 Column Skill Groups */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="clean-card p-6 flex flex-col justify-between hover:border-white/[0.22] transition-all duration-300"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-200 mb-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                    <Icon size={17} />
                  </div>

                  <h3 className="text-sm font-semibold text-zinc-100 mb-1.5">
                    {group.title}
                  </h3>

                  <p className="text-xs text-zinc-400 font-light mb-6 leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.03] border border-white/[0.06] text-zinc-300 hover:text-white hover:bg-white/[0.08] hover:border-white/[0.15] transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
