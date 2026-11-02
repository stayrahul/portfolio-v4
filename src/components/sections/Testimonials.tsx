"use client";

import { testimonialsData } from "@/data/portfolioData";

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
            Recommendations
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Feedback from commercial clients, founders, and project collaborators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonialsData.map((item) => (
            <div
              key={item.id}
              className="clean-card p-6 flex flex-col justify-between hover:border-white/[0.22] hover:-translate-y-0.5 transition-all duration-300"
            >
              <div>
                <div className="text-zinc-600 mb-3 text-lg font-serif">
                  &ldquo;&rdquo;
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-xs font-mono font-bold text-zinc-200 shrink-0">
                  {item.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-100">
                    {item.name}
                  </div>
                  <div className="text-[10px] text-zinc-500 font-mono mt-0.5">
                    {item.role} • {item.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
