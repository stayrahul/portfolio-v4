"use client";

import { statsData } from "@/data/portfolioData";
import { Code2, Sparkles, Layers, Zap } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Code2,
  Sparkles,
  Layers,
  Zap,
};

export const StatsBento = () => {
  return (
    <section id="stats" className="py-12 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statsData.map((stat) => {
            const Icon = iconMap[stat.iconName] || Code2;
            return (
              <div
                key={stat.id}
                className="clean-card p-4 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3 text-zinc-500">
                  <Icon size={16} />
                  <span className="text-[10px] font-mono">0{stat.id}</span>
                </div>

                <div>
                  <div className="text-xl sm:text-2xl font-bold text-white tracking-tight font-display">
                    {stat.value}
                  </div>
                  <div className="text-xs font-medium text-zinc-300 mt-0.5">
                    {stat.label}
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-1 line-clamp-2 font-light">
                    {stat.subtext}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
