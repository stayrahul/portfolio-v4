import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export const PageHeader = ({ eyebrow, title, description }: PageHeaderProps) => (
  <section className="pt-14 pb-12 md:pt-20 md:pb-16">
    <div className="max-w-5xl mx-auto px-5 sm:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors mb-10"
      >
        <ArrowLeft size={14} /> Home
      </Link>
      <div className="eyebrow mb-3">{eyebrow}</div>
      <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[var(--foreground)]">
        {title}
      </h1>
      <p className="mt-4 text-base text-[var(--muted)] max-w-xl leading-relaxed">{description}</p>
    </div>
  </section>
);
