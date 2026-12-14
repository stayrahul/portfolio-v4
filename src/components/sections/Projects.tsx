"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  List,
  Search,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projectsData, Project } from "@/data/portfolioData";

interface ProjectsProps {
  isFeaturedOnly?: boolean;
}

const splitTitle = (title: string) => {
  const parenOrEm = title.match(/^(.*?)\s*[(—]\s*(.*?)\)?$/);
  if (parenOrEm) return { name: parenOrEm[1].trim(), sub: parenOrEm[2].trim() };
  const hyphen = title.match(/^(.*?)\s+-\s+(.*)$/);
  if (hyphen) return { name: hyphen[1].trim(), sub: hyphen[2].trim() };
  return { name: title, sub: "" };
};

const isActiveStatus = (status?: string) =>
  Boolean(status && (status.includes("Active") || status === "Live"));

const spotlightId = 6;
const featuredGridIds = [10, 8, 7, 11];
const moreSelectedIds = [2, 3, 4, 5, 9, 13, 1];

const matchesCategory = (project: Project, key: string) => {
  if (key === "client") return project.category === "Commercial";
  if (key === "tools") return project.category === "AI & Web Apps";
  if (key === "personal") return project.category === "Portfolio" || project.category === "Flagship";
  return true;
};

const ProjectMedia = ({
  project,
  sizes,
  priority = false,
  eager = false,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  eager?: boolean;
}) => {
  if (!project.img) {
    return (
      <div className="w-full h-full flex items-center justify-center text-xs text-[var(--subtle)]">
        No preview
      </div>
    );
  }

  return (
    <Image
      src={project.img}
      alt={project.title}
      fill
      priority={priority}
      loading={priority || eager ? "eager" : undefined}
      sizes={sizes}
      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
    />
  );
};

export const Projects = ({ isFeaturedOnly = false }: ProjectsProps) => {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<Project | null>(null);

  const spotlight = useMemo(
    () => projectsData.find((p) => p.id === spotlightId),
    []
  );

  const featuredGrid = useMemo(
    () =>
      featuredGridIds
        .map((id) => projectsData.find((p) => p.id === id))
        .filter((p): p is Project => Boolean(p)),
    []
  );

  const moreSelected = useMemo(
    () =>
      moreSelectedIds
        .map((id) => projectsData.find((p) => p.id === id))
        .filter((p): p is Project => Boolean(p)),
    []
  );

  const archive = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projectsData
      .filter((p) => {
        if (!matchesCategory(p, filter)) return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.des.toLowerCase().includes(q) ||
          Boolean(p.tags?.some((t) => t.toLowerCase().includes(q)))
        );
      })
      .sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0));
  }, [filter, query]);

  const filterOptions = useMemo(
    () => [
      { key: "all", label: "All", count: projectsData.length },
      {
        key: "client",
        label: "Client work",
        count: projectsData.filter((p) => matchesCategory(p, "client")).length,
      },
      {
        key: "tools",
        label: "Tools & apps",
        count: projectsData.filter((p) => matchesCategory(p, "tools")).length,
      },
      {
        key: "personal",
        label: "Personal",
        count: projectsData.filter((p) => matchesCategory(p, "personal")).length,
      },
    ],
    []
  );

  const activeList = useMemo(() => {
    if (!isFeaturedOnly) return archive;
    return [
      ...(spotlight ? [spotlight] : []),
      ...featuredGrid,
      ...moreSelected,
    ];
  }, [isFeaturedOnly, archive, spotlight, featuredGrid, moreSelected]);

  const selectedIndex = selected
    ? activeList.findIndex((p) => p.id === selected.id)
    : -1;

  // Keyboard navigation + body scroll lock while modal is open
  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelected(null);
      } else if (e.key === "ArrowRight" && activeList.length > 1) {
        const nextIdx = (selectedIndex + 1) % activeList.length;
        setSelected(activeList[nextIdx]);
      } else if (e.key === "ArrowLeft" && activeList.length > 1) {
        const prevIdx = (selectedIndex - 1 + activeList.length) % activeList.length;
        setSelected(activeList[prevIdx]);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected, selectedIndex, activeList]);

  const stepSelected = (delta: number) => {
    if (activeList.length <= 1 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + delta + activeList.length) % activeList.length;
    setSelected(activeList[nextIdx]);
  };

  return (
    <section
      id="work"
      className={isFeaturedOnly ? "py-14 md:py-28 border-t border-[var(--border)]" : "pb-20 sm:pb-24"}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        {isFeaturedOnly ? (
          <>
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-8 sm:mb-12">
              <div>
                <div className="eyebrow mb-3">Selected work</div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--foreground)]">
                  Things I&apos;ve built
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors self-start sm:self-auto"
              >
                All {projectsData.length} projects <ArrowRight size={14} />
              </Link>
            </div>

            {/* Lead Flagship Spotlight */}
            {spotlight && (
              <div
                role="button"
                tabIndex={0}
                onClick={() => setSelected(spotlight)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(spotlight);
                  }
                }}
                className="card group grid grid-cols-1 md:grid-cols-12 overflow-hidden mb-5 sm:mb-8 cursor-pointer"
              >
                <div className="md:col-span-7 relative h-40 sm:h-auto sm:aspect-[16/10] md:aspect-auto md:min-h-[340px] overflow-hidden bg-[var(--surface-alt)] border-b md:border-b-0 md:border-r border-[var(--border)]">
                  <ProjectMedia
                    project={spotlight}
                    priority
                    sizes="(max-width: 768px) 100vw, 560px"
                  />
                </div>

                <div className="md:col-span-5 p-4 sm:p-8 flex flex-col justify-between gap-4 sm:gap-6">
                  <div>
                    <div className="flex items-center justify-between text-xs text-[var(--subtle)] mb-2 sm:mb-3">
                      <span className="inline-flex items-center gap-1.5 text-[var(--accent)] font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                        Featured build
                      </span>
                      <span className="tabular-nums">{spotlight.year}</span>
                    </div>

                    <h3 className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {splitTitle(spotlight.title).name}
                    </h3>
                    {splitTitle(spotlight.title).sub && (
                      <div className="text-xs sm:text-sm text-[var(--subtle)] mt-0.5 sm:mt-1">
                        {splitTitle(spotlight.title).sub}
                      </div>
                    )}

                    <p className="mt-2.5 sm:mt-4 text-xs sm:text-sm text-[var(--muted)] leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {spotlight.longDes || spotlight.des}
                    </p>

                    {spotlight.metrics && (
                      <div className="hidden sm:block mt-4 text-xs text-[var(--foreground)] bg-[var(--surface-alt)] border border-[var(--border)] rounded-lg px-3 py-2">
                        {spotlight.metrics}
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {spotlight.tags?.slice(0, 4).map((t, i) => (
                        <span key={t} className={`tag ${i >= 2 ? "hidden sm:inline-flex" : ""}`}>
                          {t}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center gap-3 pt-3 sm:pt-4 border-t border-[var(--border)]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <a
                        href={spotlight.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                      >
                        Live site <ArrowUpRight size={14} />
                      </a>
                      {spotlight.sourceCode && (
                        <a
                          href={spotlight.sourceCode}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                        >
                          <FaGithub size={14} /> Code
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelected(spotlight)}
                        className="ml-auto text-xs text-[var(--subtle)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
                      >
                        Case details →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2x2 Curated Featured Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {featuredGrid.map((project) => {
                const { name, sub } = splitTitle(project.title);
                return (
                  <article
                    key={project.id}
                    onClick={() => setSelected(project)}
                    className="card group p-3 sm:p-5 flex flex-col justify-between cursor-pointer hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="relative h-32 sm:h-auto sm:aspect-[16/10] rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]">
                        <ProjectMedia
                          project={project}
                          sizes="(max-width: 768px) 100vw, 460px"
                        />
                        <div className="hidden sm:block absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity px-2.5 py-1 rounded-full bg-black/75 text-white text-[11px] font-medium backdrop-blur-sm">
                          View details
                        </div>
                      </div>

                      <div className="mt-3 sm:mt-5 flex items-start justify-between gap-3 sm:gap-4">
                        <div className="min-w-0">
                          <h3 className="font-display text-[15px] sm:text-lg font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors truncate">
                            {name}
                          </h3>
                          {sub && (
                            <div className="text-xs sm:text-sm text-[var(--subtle)] mt-0.5 truncate">
                              {sub}
                            </div>
                          )}
                        </div>
                        <span className="text-xs text-[var(--subtle)] tabular-nums shrink-0 pt-0.5 sm:pt-1">
                          {project.year}
                        </span>
                      </div>

                      <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-[var(--muted)] leading-relaxed line-clamp-2">
                        {project.des}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 sm:mt-5 sm:pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2 sm:gap-3">
                      <div className="flex flex-wrap gap-1.5 min-w-0">
                        {project.tags?.slice(0, 3).map((t, i) => (
                          <span key={t} className={`tag ${i >= 2 ? "hidden sm:inline-flex" : ""}`}>
                            {t}
                          </span>
                        ))}
                      </div>

                      <div
                        className="flex items-center gap-1 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.sourceCode && (
                          <a
                            href={project.sourceCode}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${name} source code`}
                            className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
                          >
                            <FaGithub size={14} />
                          </a>
                        )}
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${name}`}
                          className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--accent)] hover:bg-[var(--surface-alt)] transition-colors"
                        >
                          <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Compact Other Projects Strip */}
            <div className="mt-12 sm:mt-14">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-[var(--subtle)]">
                  More projects &amp; client work
                </h3>
                <Link
                  href="/projects"
                  className="text-sm text-[var(--muted)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1"
                >
                  Browse all {projectsData.length} <ArrowRight size={13} />
                </Link>
              </div>

              <div className="border-t border-[var(--border)]">
                {moreSelected.map((project) => {
                  const { name, sub } = splitTitle(project.title);
                  return (
                    <div
                      key={project.id}
                      onClick={() => setSelected(project)}
                      className="group grid grid-cols-12 gap-3 sm:gap-4 items-center py-3 sm:py-3.5 border-b border-[var(--border)] cursor-pointer hover:bg-[var(--surface)]/50 px-2 -mx-2 rounded-lg transition-colors"
                    >
                      <span className="col-span-2 sm:col-span-1 text-xs text-[var(--subtle)] tabular-nums">
                        {project.year}
                      </span>
                      <div className="col-span-8 sm:col-span-7 flex items-center gap-3 min-w-0">
                        {project.img && (
                          <div className="hidden sm:block relative w-12 h-8 rounded overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)] shrink-0">
                            <Image
                              src={project.img}
                              alt={name}
                              fill
                              sizes="48px"
                              className="object-cover object-top"
                            />
                          </div>
                        )}
                        <div className="min-w-0 truncate">
                          <span className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                            {name}
                          </span>
                          <span className="hidden sm:inline text-xs text-[var(--subtle)]">
                            {" "}
                            — {sub || project.des}
                          </span>
                        </div>
                      </div>
                      <div className="hidden sm:flex col-span-3 justify-end gap-1.5">
                        {project.tags?.slice(0, 2).map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div
                        className="col-span-2 sm:col-span-1 flex justify-end"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${name}`}
                          className="p-1.5 rounded-full text-[var(--subtle)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
                        >
                          <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          /* Complete Archive Page (/projects) */
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              {/* Filter Tabs with Live Counts */}
              <div className="flex flex-wrap gap-1.5">
                {filterOptions.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setFilter(f.key)}
                    className={`px-3.5 py-1.5 rounded-full text-sm transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                      filter === f.key
                        ? "bg-[var(--foreground)] text-[var(--background)] font-medium"
                        : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)]"
                    }`}
                  >
                    <span>{f.label}</span>
                    <span
                      className={`text-xs tabular-nums ${
                        filter === f.key ? "opacity-70" : "text-[var(--subtle)]"
                      }`}
                    >
                      {f.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Search + View Switcher */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1 sm:w-64">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--subtle)]"
                  />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search projects or tech..."
                    className="clean-input pl-9 pr-8 py-2"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--subtle)] hover:text-[var(--foreground)] cursor-pointer"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <div className="flex items-center p-1 rounded-full border border-[var(--border)] bg-[var(--surface)]">
                  <button
                    type="button"
                    onClick={() => setView("grid")}
                    aria-label="Grid view"
                    title="Card grid"
                    className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                      view === "grid"
                        ? "bg-[var(--surface-alt)] text-[var(--foreground)]"
                        : "text-[var(--subtle)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <LayoutGrid size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setView("list")}
                    aria-label="List view"
                    title="Compact list"
                    className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                      view === "list"
                        ? "bg-[var(--surface-alt)] text-[var(--foreground)]"
                        : "text-[var(--subtle)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    <List size={15} />
                  </button>
                </div>
              </div>
            </div>

            {view === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {archive.map((project, index) => {
                  const { name, sub } = splitTitle(project.title);
                  return (
                    <article
                      key={project.id}
                      onClick={() => setSelected(project)}
                      className="card group p-3 sm:p-5 flex flex-col justify-between cursor-pointer hover:-translate-y-0.5"
                    >
                      <div>
                        <div className="relative h-32 sm:h-auto sm:aspect-[16/10] rounded-lg overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]">
                          <ProjectMedia
                            project={project}
                            eager={index < 2}
                            sizes="(max-width: 768px) 100vw, 460px"
                          />
                        </div>

                        <div className="mt-3 sm:mt-4 flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="font-display text-[15px] sm:text-lg font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors truncate">
                              {name}
                            </h3>
                            {sub && (
                              <div className="text-xs sm:text-sm text-[var(--subtle)] truncate">{sub}</div>
                            )}
                          </div>
                          <span className="text-xs text-[var(--subtle)] tabular-nums shrink-0 pt-0.5 sm:pt-1">
                            {project.year}
                          </span>
                        </div>

                        <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[var(--muted)] leading-relaxed line-clamp-2">
                          {project.des}
                        </p>
                      </div>

                      <div className="mt-3 pt-2.5 sm:mt-5 sm:pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags?.slice(0, 3).map((t, i) => (
                            <span key={t} className={`tag ${i >= 2 ? "hidden sm:inline-flex" : ""}`}>
                              {t}
                            </span>
                          ))}
                        </div>
                        <div
                          className="flex items-center gap-1 shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.sourceCode && (
                            <a
                              href={project.sourceCode}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${name} source`}
                              className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)]"
                            >
                              <FaGithub size={14} />
                            </a>
                          )}
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${name}`}
                            className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--accent)] hover:bg-[var(--surface-alt)]"
                          >
                            <ArrowUpRight size={15} />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="border-t border-[var(--border)]">
                {archive.map((project) => {
                  const { name, sub } = splitTitle(project.title);
                  return (
                    <div
                      key={project.id}
                      onClick={() => setSelected(project)}
                      className="group grid grid-cols-12 gap-4 items-center py-4 border-b border-[var(--border)] cursor-pointer hover:bg-[var(--surface)]/50 px-2 -mx-2 rounded-lg transition-colors"
                    >
                      <span className="col-span-2 sm:col-span-1 text-sm text-[var(--subtle)] tabular-nums">
                        {project.year}
                      </span>
                      <div className="col-span-8 sm:col-span-7 flex items-center gap-3.5 min-w-0">
                        <div className="hidden sm:block relative w-14 h-9 rounded-md overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)] shrink-0">
                          {project.img && (
                            <Image
                              src={project.img}
                              alt={name}
                              fill
                              sizes="56px"
                              className="object-cover object-top"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[15px] font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors truncate">
                            {name}
                          </div>
                          <div className="text-xs text-[var(--subtle)] truncate">
                            {sub || project.des}
                          </div>
                        </div>
                      </div>
                      <div className="hidden sm:flex col-span-3 flex-wrap justify-end gap-1.5">
                        {project.tags?.slice(0, 2).map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                      <div
                        className="col-span-2 sm:col-span-1 flex justify-end gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open live site"
                          className="p-1.5 rounded-full text-[var(--subtle)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)]"
                        >
                          <ArrowUpRight size={15} />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {archive.length === 0 && (
              <div className="py-16 text-center text-sm text-[var(--muted)]">
                Nothing matches &ldquo;{query}&rdquo;.
              </div>
            )}
          </>
        )}
      </div>

      {/* Project Detail Modal with Prev/Next Navigation */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/65 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Controls */}
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2 text-xs text-[var(--subtle)]">
                <span className="tabular-nums">{selected.year}</span>
                <span>·</span>
                <span>{selected.category}</span>
                {selected.status && (
                  <>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1.5 text-[var(--foreground)]">
                      {isActiveStatus(selected.status) && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--status)]" />
                      )}
                      {selected.status}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-1">
                {activeList.length > 1 && selectedIndex >= 0 && (
                  <div className="flex items-center gap-1 mr-1">
                    <button
                      type="button"
                      onClick={() => stepSelected(-1)}
                      aria-label="Previous project"
                      className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                    </button>
                    <span className="text-xs text-[var(--subtle)] tabular-nums px-1">
                      {selectedIndex + 1}/{activeList.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepSelected(1)}
                      aria-label="Next project"
                      className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
                    >
                      <ArrowRight size={15} />
                    </button>
                  </div>
                )}
                <button
                  onClick={() => setSelected(null)}
                  className="p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] cursor-pointer"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              {splitTitle(selected.title).name}
            </h3>
            {splitTitle(selected.title).sub && (
              <p className="text-sm text-[var(--subtle)] mt-1">
                {splitTitle(selected.title).sub}
              </p>
            )}

            <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)] my-6">
              <ProjectMedia project={selected} sizes="(max-width: 768px) 100vw, 640px" />
            </div>

            <p className="text-[15px] text-[var(--muted)] leading-relaxed">
              {selected.longDes || selected.des}
            </p>

            {selected.metrics && (
              <div className="mt-5 px-4 py-3 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-sm text-[var(--foreground)]">
                {selected.metrics}
              </div>
            )}

            {selected.features && selected.features.length > 0 && (
              <div className="mt-6">
                <div className="text-xs font-medium text-[var(--subtle)] mb-3">
                  What&apos;s inside
                </div>
                <ul className="space-y-2">
                  {selected.features.map((f) => (
                    <li key={f} className="flex gap-3 text-sm text-[var(--foreground)]">
                      <span className="mt-2 w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selected.tags && (
              <div className="mt-6 flex flex-wrap gap-1.5">
                {selected.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Visit site <ArrowUpRight size={15} />
              </a>
              {selected.sourceCode && (
                <a
                  href={selected.sourceCode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <FaGithub size={15} /> Source code
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
