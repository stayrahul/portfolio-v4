"use client";

import { Code2, Layers, Cpu, ShieldCheck } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Architecture",
    icon: Code2,
    badge: "Production Ready",
    description: "Building responsive, accessible, high-performance web applications with modern rendering patterns.",
    skills: ["React 19", "Next.js 16 (Turbopack)", "TypeScript", "App Router / SSR", "State Machines", "Semantic HTML5", "Web Performance (LCP)"]
  },
  {
    title: "Backend & Distributed Systems",
    icon: Cpu,
    badge: "Core Engineering",
    description: "Architecting resilient REST & RPC services, scalable database schemas, and robust server runtimes.",
    skills: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Prisma / Drizzle", "Edge Runtime", "API Authentication"]
  },
  {
    title: "AI Reliability & Agent Systems",
    icon: ShieldCheck,
    badge: "Specialization",
    description: "Autonomous agent runtime engineering, deterministic hook pipelines, and LLM grounding workflows.",
    skills: ["Gravitas Runtime", "Agent Skills Protocol", "Gemini 3.8 / Live API", "Vercel AI SDK", "Context Engineering", "Evaluation Gates"]
  },
  {
    title: "Interface Craft & Design Systems",
    icon: Layers,
    badge: "Design Engineering",
    description: "Crafting intentional typography, tactile micro-interactions, responsive grids, and design tokens.",
    skills: ["Tailwind CSS v4", "Framer Motion", "Figma Design Systems", "WCAG AA / a11y", "Micro-interactions", "Responsive Layouts"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-16 md:py-24 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-400 mb-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <span>Engineering Disciplines</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
            Technical Stack &amp; Focus
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Technologies, libraries, and architecture patterns I use to ship production software.
          </p>
        </div>

        {/* 4 Card Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="clean-card p-6 flex flex-col justify-between hover:border-white/[0.22] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                      <Icon size={17} />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/[0.03] border border-white/[0.07] text-zinc-400">
                      {group.badge}
                    </span>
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
