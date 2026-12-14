import { educationData } from "@/data/portfolioData";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface JourneyProps {
  isSpotlight?: boolean;
}

export const Journey = ({ isSpotlight = false }: JourneyProps) => {
  return (
    <section
      id="education"
      className={isSpotlight ? "py-16 md:py-24 border-t border-[var(--border)]" : "pb-24"}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {isSpotlight && (
          <div className="md:col-span-4">
            <div className="eyebrow mb-2.5">Education</div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
              Where I&apos;ve studied
            </h2>
            <Link
              href="/journey"
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              More detail <ArrowRight size={14} />
            </Link>
          </div>
        )}

        <ol className={isSpotlight ? "md:col-span-8" : "md:col-span-12"}>
          {educationData.map((edu) => (
            <li
              key={edu.id}
              className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6 py-6 border-b border-[var(--border)] first:border-t"
            >
              <div className="text-sm text-[var(--subtle)] tabular-nums sm:pt-0.5">{edu.period}</div>
              <div className="sm:col-span-3">
                {edu.institutionUrl ? (
                  <a
                    href={edu.institutionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-[15px] font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors"
                  >
                    {edu.institution}
                    <ArrowUpRight size={14} className="text-[var(--subtle)] group-hover:text-[var(--accent)]" />
                  </a>
                ) : (
                  <div className="text-[15px] font-medium text-[var(--foreground)]">{edu.institution}</div>
                )}
                <div className="text-sm text-[var(--muted)] mt-0.5">
                  {edu.degree} · {edu.location}
                </div>

                {!isSpotlight && (
                  <>
                    <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">{edu.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {edu.skills.map((s) => (
                        <span key={s} className="tag">{s}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
