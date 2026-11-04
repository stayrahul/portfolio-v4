"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, GraduationCap, MapPin } from "lucide-react";

export const StatsBento = () => {
  const [nepalTime, setNepalTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kathmandu",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setNepalTime(timeStr);
      } catch {
        setNepalTime("UTC+5:45");
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="stats" className="py-10 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {/* Card 1: 16+ Production Builds */}
          <Link
            href="/projects"
            className="clean-card group p-5 flex flex-col justify-between sm:col-span-2 hover:border-white/[0.22] transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <Code2 size={15} className="text-zinc-300" />
                  <span>Production Software</span>
                </div>
                <ArrowUpRight size={14} className="text-zinc-500 group-hover:text-white transition-colors" />
              </div>

              <div className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-display mb-1">
                16+ Builds
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Municipal civic portals, enterprise ERP suites, AI reliability runtimes, and commercial commerce platforms.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 mt-3 border-t border-white/[0.06]">
              {["Simraungadh Civic", "Gravitas AI", "Hostel ERP", "Face ID Mac", "PocketOps"].map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] border border-white/[0.06] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Link>

          {/* Card 2: Academic Track */}
          <Link
            href="/journey"
            className="clean-card group p-5 flex flex-col justify-between hover:border-white/[0.22] transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-3 text-xs font-mono text-zinc-400">
                <GraduationCap size={15} className="text-zinc-300" />
                <span>02</span>
              </div>

              <div className="text-2xl font-bold tracking-tight text-white font-display">
                BCSIT
              </div>
              <div className="text-xs font-medium text-zinc-300 mt-0.5">
                Quest College
              </div>
              <p className="text-[11px] text-zinc-500 mt-1 line-clamp-2 font-light">
                Pokhara University affiliated, Gwarko, Lalitpur
              </p>
            </div>

            <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-400">
              <span className="text-emerald-400">Current</span>
              <span className="text-zinc-500">2026—Now</span>
            </div>
          </Link>

          {/* Card 3: Coordinates & Live Telemetry */}
          <div className="clean-card p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 text-xs font-mono text-zinc-400">
                <MapPin size={15} className="text-zinc-300" />
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              </div>

              <div className="text-sm font-semibold text-white tracking-tight">
                Kathmandu &amp; Lalitpur
              </div>
              <div className="text-xs text-zinc-400 font-mono mt-0.5">
                Nepal (NPT)
              </div>
              <div className="text-xs font-mono text-emerald-400 mt-2 font-semibold tabular-nums">
                {nepalTime || "UTC+5:45"}
              </div>
            </div>

            <div className="pt-3 border-t border-white/[0.06] text-[10px] font-mono text-zinc-500">
              Remote Worldwide
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
