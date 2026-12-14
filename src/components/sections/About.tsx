const toolbox = [
  { group: "Core", items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL"] },
  { group: "Also use", items: ["Express", "MongoDB", "Prisma", "Framer Motion", "C / C++", "Git"] },
  { group: "Design & ship", items: ["Figma", "Vercel", "Accessibility", "Gemini API"] },
];

export const About = () => {
  return (
    <section id="about" className="py-16 md:py-24 border-t border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        <div className="md:col-span-4">
          <div className="eyebrow mb-2.5">About</div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            A bit about me
          </h2>
        </div>

        <div className="md:col-span-8 space-y-6 text-[15px] sm:text-base leading-relaxed text-[var(--muted)]">
          <p>
            Started with plain HTML and CSS in 2023 and never stopped shipping. I like turning ideas
            into clean, fast software — from local business sites and civic portals to developer tools
            and CS coursework projects.
          </p>

          <div className="pt-2 space-y-4">
            {toolbox.map((row) => (
              <div key={row.group} className="grid grid-cols-1 sm:grid-cols-4 gap-2 sm:gap-6">
                <div className="text-xs sm:text-sm text-[var(--subtle)] sm:pt-1">{row.group}</div>
                <div className="sm:col-span-3 flex flex-wrap gap-1.5">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-md text-xs sm:text-[13px] text-[var(--foreground)] border border-[var(--border)] bg-[var(--surface)]/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
