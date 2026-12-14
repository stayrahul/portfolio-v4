"use client";

import { useEffect, useState } from "react";
import { X, Mail, MapPin, Download, Copy, Check } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { selfData, skillsData, educationData } from "@/data/portfolioData";
import { copyToClipboard } from "@/lib/clipboard";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    await copyToClipboard(selfData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 text-[var(--foreground)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-[var(--border)]">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[var(--foreground)] tracking-tight font-display">
              Sushant Kushwaha
            </h2>
            <p className="text-xs sm:text-sm text-[var(--muted)] mt-1">
              a.k.a. Rahul · <span className="font-mono">@stayrahul</span> · Web developer &amp; CS student
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-[var(--muted)]">
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="text-[var(--subtle)]" />
                <span>{selfData.location}</span>
              </span>
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 hover:text-[var(--foreground)] transition-colors cursor-pointer"
              >
                <Mail size={13} className="text-[var(--subtle)]" />
                <span>{selfData.email}</span>
                {copied ? <Check size={12} className="text-[var(--status)]" /> : <Copy size={12} />}
              </button>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-6 space-y-6 text-sm">
          {/* Summary */}
          <div>
            <h3 className="text-xs font-medium text-[var(--accent)] mb-2">Summary</h3>
            <p className="text-[var(--muted)] leading-relaxed">
              Computer science student from Nepal who builds web apps for real people — a civic portal for my hometown, client sites for local businesses, and developer tools. I mostly work with TypeScript, Next.js, Node.js and PostgreSQL.
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-medium text-[var(--accent)] mb-3">Education</h3>
            <div className="space-y-3">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className="p-4 rounded-xl bg-[var(--surface-alt)]/70 border border-[var(--border)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <span className="font-medium text-[var(--foreground)]">{edu.institution}</span>
                    <span className="text-xs text-[var(--subtle)] tabular-nums">{edu.period}</span>
                  </div>
                  <div className="text-xs text-[var(--muted)] mb-2">
                    {edu.degree} · {edu.location}
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Skills */}
          <div>
            <h3 className="text-xs font-medium text-[var(--accent)] mb-3">Toolbox</h3>
            <div className="flex flex-wrap gap-1.5">
              {skillsData.map((skill) => (
                <span key={skill} className="tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-3">
          <a
            href="/Rahul-Kushwaha-CV.pdf"
            download="Sushant-Kushwaha-CV.pdf"
            className="btn-primary"
          >
            <Download size={14} /> Download PDF
          </a>
          <a
            href={selfData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <FaGithub size={14} /> GitHub
          </a>
        </div>
      </div>
    </div>
  );
};
