"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { selfData } from "@/data/portfolioData";

export const Hero = () => {
  const [localTime, setLocalTime] = useState("");
  const [avatarSrc, setAvatarSrc] = useState("https://github.com/stayrahul.png");

  useEffect(() => {
    const update = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Kathmandu",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setLocalTime("");
      }
    };
    const init = setTimeout(update, 0);
    const timer = setInterval(update, 30000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, []);

  return (
    <section id="home" className="relative pt-14 pb-16 md:pt-24 md:pb-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[700px] h-[280px] rounded-full blur-3xl opacity-35"
        style={{
          background: "radial-gradient(closest-side, var(--accent-soft), transparent)",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-9">
          <div className="flex items-center gap-3.5">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-alt)]">
              <Image
                src={avatarSrc}
                alt={selfData.name}
                fill
                priority
                sizes="56px"
                className="object-cover"
                onError={() => setAvatarSrc("/profile.png")}
              />
            </div>
            <div>
              <div className="text-sm font-medium text-[var(--foreground)]">
                Sushant Kushwaha
              </div>
              <div className="text-xs sm:text-sm text-[var(--muted)]">
                a.k.a. Rahul Kushwaha · <span className="font-mono text-[12px] sm:text-[13px]">@stayrahul</span>
              </div>
            </div>
          </div>

          <div className="text-xs text-[var(--subtle)] tabular-nums">
            Lalitpur, Nepal{localTime ? ` · ${localTime}` : ""}
          </div>
        </div>

        <h1 className="font-display text-[2.35rem] sm:text-6xl md:text-[4.25rem] leading-[1.04] tracking-[-0.035em] font-semibold text-[var(--foreground)] max-w-4xl">
          I design &amp; build{" "}
          <span className="text-[var(--accent)]">fast, thoughtful</span> software for the web.
        </h1>

        <p className="mt-6 text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl">
          CS student and full-stack developer from Nepal. I ship practical web apps, client
          platforms, and developer tools with Next.js, TypeScript, and PostgreSQL.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link href="/projects" className="btn-primary">
            See my work
            <ArrowRight size={15} />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Say hello
          </Link>
          <div className="flex items-center gap-1 ml-1">
            {[
              { href: selfData.socials.github, icon: FaGithub, label: "GitHub" },
              { href: selfData.socials.linkedin, icon: FaLinkedin, label: "LinkedIn" },
              { href: selfData.socials.twitter, icon: FaTwitter, label: "Twitter" },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2.5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Now */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--border)] rounded-2xl overflow-hidden border border-[var(--border)]">
          <div className="bg-[var(--surface)]/70 p-4 sm:p-5">
            <div className="text-xs text-[var(--subtle)] mb-1">Studying</div>
            <div className="text-sm text-[var(--foreground)] leading-relaxed">
              Bachelor&apos;s in CS &amp; IT (BCSIT), Lalitpur
            </div>
          </div>
          <div className="bg-[var(--surface)]/70 p-4 sm:p-5">
            <div className="text-xs text-[var(--subtle)] mb-1">Building</div>
            <a
              href="https://simraungadh.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group text-sm text-[var(--foreground)] hover:text-[var(--accent)] transition-colors leading-relaxed inline-flex items-start gap-1"
            >
              <span>Simraungadh App — civic &amp; heritage portal</span>
              <ArrowUpRight
                size={14}
                className="mt-0.5 shrink-0 text-[var(--subtle)] group-hover:text-[var(--accent)]"
              />
            </a>
          </div>
          <div className="bg-[var(--surface)]/70 p-4 sm:p-5">
            <div className="text-xs text-[var(--subtle)] mb-1">Open to</div>
            <div className="text-sm text-[var(--foreground)] leading-relaxed flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--status)] shrink-0" />
              Internships &amp; freelance web projects
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
