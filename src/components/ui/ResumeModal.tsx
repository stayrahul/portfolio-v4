"use client";

import { useEffect, useState } from "react";
import { X, Mail, MapPin, ExternalLink, Copy, Check } from "lucide-react";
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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = async () => {
    await copyToClipboard(selfData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl bg-[#111114] border border-white/[0.12] p-6 sm:p-8 text-zinc-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Sushant Kushwaha
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-1 font-mono">
              (formerly Rahul Kushwaha) • @stayrahul • Full-Stack Software Engineer &amp; BCSIT Undergraduate
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-zinc-400">
              <span className="flex items-center gap-1.5">
                <MapPin size={13} className="text-zinc-500" />
                <span>{selfData.location}</span>
              </span>
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
              >
                <Mail size={13} className="text-zinc-500" />
                <span>{selfData.email}</span>
                {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={selfData.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-1.5 px-3"
            >
              <FaGithub size={13} />
              <span>GitHub</span>
              <ExternalLink size={11} />
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="py-6 space-y-6 text-xs sm:text-sm">
          {/* Summary */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-2">
              Summary
            </h3>
            <p className="text-zinc-300 leading-relaxed font-light">
              Undergraduate computer science student at Quest International College with practical experience building production web applications, commercial portals, and design systems. Focused on TypeScript, Next.js, React, Node.js, and clean software architecture.
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-3">
              Education
            </h3>
            <div className="space-y-4">
              {educationData.map((edu) => (
                <div key={edu.id} className="p-3.5 rounded-lg bg-zinc-900/50 border border-white/[0.05]">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                    <span className="font-semibold text-zinc-100">{edu.institution}</span>
                    <span className="text-xs text-zinc-500 font-mono">{edu.period}</span>
                  </div>
                  <div className="text-xs text-zinc-400 mb-1.5">
                    {edu.degree} • {edu.location}
                  </div>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Skills */}
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-3">
              Technical Proficiencies
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {skillsData.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded text-xs font-mono bg-zinc-900 border border-white/[0.06] text-zinc-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
