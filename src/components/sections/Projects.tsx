"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, X, CheckCircle2, ArrowRight, Search, Layers, Calendar } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectsData, Project } from "@/data/portfolioData";

interface ProjectsProps {
  isFeaturedOnly?: boolean;
}

export const Projects = ({ isFeaturedOnly = false }: ProjectsProps) => {
  const [filter, setFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const featuredIds = [1, 16, 3, 2, 4, 10];

  const filteredProjects = projectsData.filter((project) => {
    if (isFeaturedOnly) {
      return featuredIds.includes(project.id);
    }

    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.des.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.tags && project.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())));

    if (!matchesSearch) return false;

    if (filter === "commercial") return project.category === "Commercial" || Boolean(project.tags?.includes("Commercial"));
    if (filter === "personal") return project.category === "Portfolio" || project.category === "Flagship" || Boolean(project.tags?.includes("Personal"));
    if (filter === "tools") return project.category === "AI & Web Apps";

    return true;
  });

  // Sort featured so Simraungadh and Gravitas lead
  const displayProjects = isFeaturedOnly
    ? [...filteredProjects].sort((a, b) => featuredIds.indexOf(a.id) - featuredIds.indexOf(b.id))
    : filteredProjects;

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-400 mb-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <span>Selected Portfolio</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
              {isFeaturedOnly ? "Featured Production Systems" : "All Projects Archive"}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1">
              {isFeaturedOnly
                ? "Civic portals, AI reliability frameworks, and full-stack commercial platforms."
                : `A complete catalog of ${projectsData.length}+ software projects and experiments.`}
            </p>
          </div>

          {isFeaturedOnly ? (
            <Link
              href="/projects"
              className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 font-mono tracking-wide py-1"
            >
              <span>View full archive ({projectsData.length})</span>
              <ArrowRight size={13} />
            </Link>
          ) : (
            <div className="w-full sm:w-64 relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="clean-input pl-9 text-xs py-2"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                >
                  <X size={13} />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Filters if on archive page */}
        {!isFeaturedOnly && (
          <div className="flex items-center gap-2 mb-8 overflow-x-auto no-scrollbar pb-1">
            {[
              { key: "all", label: "All" },
              { key: "commercial", label: "Commercial" },
              { key: "personal", label: "Personal & Open Source" },
              { key: "tools", label: "Tools & Systems" },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  filter === f.key
                    ? "bg-white text-zinc-950 font-semibold shadow-sm"
                    : "bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.06]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="clean-card group p-5 flex flex-col justify-between cursor-pointer hover:border-white/[0.22] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div>
                {/* Modern App Window Bezel */}
                <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black/90 border border-white/[0.09] mb-4.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.8)]">
                  {/* Window Title Bar */}
                  <div className="flex items-center justify-between px-3 py-2 bg-[#121217]/95 border-b border-white/[0.07]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-400/60" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/60" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/60" />
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 truncate max-w-[160px]">
                      {project.link.replace("https://", "").replace("http://", "").replace("www.", "")}
                    </div>
                    <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-400 px-1.5 py-0.5 rounded bg-white/[0.05]">
                      {project.year || "2026"}
                    </span>
                  </div>

                  {/* Screenshot Image */}
                  <div className="relative w-full h-[calc(100%-29px)] overflow-hidden">
                    {project.img ? (
                      <Image
                        src={project.img}
                        alt={project.title}
                        fill
                        loading="lazy"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-600 font-mono text-xs">
                        No Preview Available
                      </div>
                    )}
                  </div>
                </div>

                {/* Project Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-base font-semibold text-zinc-100 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  {project.status && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
                      {project.status}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2 mb-4 font-light">
                  {project.des}
                </p>
              </div>

              {/* Tags & Action Links */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-2 mt-auto">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags?.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] border border-white/[0.06] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                  {project.sourceCode && (
                    <a
                      href={project.sourceCode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/[0.06]"
                      aria-label="Source code"
                    >
                      <FaGithub size={14} />
                    </a>
                  )}
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 text-zinc-400 hover:text-white transition-colors rounded-md hover:bg-white/[0.06]"
                    aria-label="Live preview"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {displayProjects.length === 0 && (
          <div className="py-16 text-center text-zinc-500 text-sm">
            No projects found matching your criteria.
          </div>
        )}
      </div>

      {/* Clean Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0c0c10] border border-white/[0.12] p-6 text-zinc-100 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.08] transition-colors"
              aria-label="Close dialog"
            >
              <X size={18} />
            </button>

            {/* Header info */}
            <div className="flex items-center gap-2 mb-3 text-xs font-mono text-zinc-400">
              <span className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/[0.08] text-zinc-300">
                {selectedProject.category}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {selectedProject.year || "2026"}
              </span>
              <span>•</span>
              <span className="text-emerald-400">{selectedProject.status}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
              {selectedProject.title}
            </h3>

            {/* Preview Image */}
            {selectedProject.img && (
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-zinc-950 border border-white/[0.08] mb-6 shadow-lg">
                <Image
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Description */}
            <p className="text-sm text-zinc-300 leading-relaxed font-light mb-6">
              {selectedProject.longDes || selectedProject.des}
            </p>

            {/* Key Features */}
            {selectedProject.features && selectedProject.features.length > 0 && (
              <div className="mb-6 space-y-2.5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                  <Layers size={13} /> Key Architecture &amp; Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProject.features.map((feat, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.05] text-xs text-zinc-300"
                    >
                      <CheckCircle2 size={13} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {selectedProject.tags && (
              <div className="flex flex-wrap gap-1.5 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-white/[0.04] border border-white/[0.07] text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/[0.08]">
              {selectedProject.sourceCode && (
                <a
                  href={selectedProject.sourceCode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xs"
                >
                  <FaGithub size={13} />
                  <span>View Source</span>
                </a>
              )}
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs"
              >
                <span>Visit Live Site</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
