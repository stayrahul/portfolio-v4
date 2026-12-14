"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon } from "lucide-react";
import { navItems } from "@/data/portfolioData";

const ResumeModal = dynamic(
  () => import("./ResumeModal").then((m) => m.ResumeModal),
  { ssr: false }
);

export const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const toggleTheme = () => {
    const nextLight = !document.documentElement.classList.contains("light");
    document.documentElement.classList.toggle("light", nextLight);
    try {
      localStorage.setItem("portfolio-theme", nextLight ? "light" : "dark");
    } catch {
      // ignore
    }
  };

  const isActive = (link: string) =>
    !link.startsWith("/#") && link !== "/" && pathname.startsWith(link);

  return (
    <>
      <header className="sticky top-0 z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="font-display font-semibold text-[15px] tracking-tight text-[var(--foreground)]">
            sushant<span className="text-[var(--accent)]">.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className={`transition-colors ${
                  isActive(item.link)
                    ? "text-[var(--foreground)]"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <button
              onClick={() => setIsResumeOpen(true)}
              className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
            >
              Resume
            </button>
          </nav>

          <div className="flex items-center gap-1">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              <Sun size={16} className="theme-sun" />
              <Moon size={16} className="theme-moon" />
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] md:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-[var(--border)] px-5 py-3 flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm text-[var(--foreground)]"
              >
                {item.name}
              </Link>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                setIsResumeOpen(true);
              }}
              className="py-2.5 text-sm text-left text-[var(--foreground)]"
            >
              Resume
            </button>
          </div>
        )}
      </header>

      {isResumeOpen && (
        <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      )}
    </>
  );
};
