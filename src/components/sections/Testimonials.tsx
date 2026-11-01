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
              className="clean-card p-5 flex flex-col justify-between"
            >
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-light mb-6">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="pt-4 border-t border-white/[0.06]">
                <div className="text-xs font-semibold text-zinc-100">
                  {item.name}
                </div>
                <div className="text-[11px] text-zinc-500 font-mono mt-0.5">
                  {item.role} • {item.company}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
