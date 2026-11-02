"use client";

import { useState, FormEvent } from "react";
import { Check, Copy, ArrowRight, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { selfData } from "@/data/portfolioData";
import { copyToClipboard } from "@/lib/clipboard";
import Link from "next/link";

const topicPresets = [
  "New Project",
  "Freelance Opportunity",
  "Engineering Role",
  "Collaboration",
  "General Inquiry"
];

interface ContactProps {
  isSimpleCTA?: boolean;
}

export const Contact = ({ isSimpleCTA = false }: ContactProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [messageText, setMessageText] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<string>("New Project");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    await copyToClipboard(selfData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          topic: selectedTopic || "General Inquiry",
          message: messageText,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
        setName("");
        setEmail("");
        setMessageText("");
      } else {
        throw new Error(data.error || "Unable to send message.");
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to send message. Please email directly.";
      setErrorMsg(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Home Page Minimal CTA Version
  if (isSimpleCTA) {
    return (
      <section id="contact" className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="clean-card relative p-8 sm:p-14 text-center flex flex-col items-center overflow-hidden">
            <div 
              aria-hidden="true" 
              className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[160px] bg-gradient-to-b from-white/[0.08] to-transparent blur-3xl rounded-full" 
            />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-6 shadow-[inset_0_1px_0_rgba(16,185,129,0.15)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Available for new projects</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight font-display mb-3 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              Let&apos;s build something exceptional
            </h2>

            <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed font-light mb-8">
              Whether you need a full-stack web application, architecture consulting, or a modern high-performance redesign, my inbox is always open.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3">
              <Link
                href="/contact"
                className="btn-primary text-xs sm:text-sm w-full sm:w-auto"
              >
                <span>Open contact form</span>
                <ArrowRight size={14} />
              </Link>

              <button
                onClick={handleCopyEmail}
                className="btn-secondary text-xs sm:text-sm w-full sm:w-auto"
              >
                {copiedEmail ? (
                  <>
                    <Check size={14} className="text-emerald-400" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href={selfData.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs sm:text-sm w-full sm:w-auto"
              >
                <FaWhatsapp size={14} className="text-emerald-400" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Dedicated /contact Page Full Form Version
  return (
    <section id="contact" className="py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-8 items-start">
          {/* Main Form */}
          <div className="clean-card p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-white mb-2">Send a message</h2>
            <p className="text-xs text-zinc-400 mb-6">
              Fill out the details below and I&apos;ll get back to you within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs text-zinc-400 font-mono">Topic</label>
                <div className="flex flex-wrap gap-1.5">
                  {topicPresets.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelectedTopic(t)}
                      className={`px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                        selectedTopic === t
                          ? "bg-white text-zinc-950 font-semibold"
                          : "bg-zinc-900 text-zinc-400 hover:text-white border border-white/[0.06]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs text-zinc-400 font-mono">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="clean-input"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs text-zinc-400 font-mono">
                    Email
                  </label>
                  <input
                    id="email"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="clean-input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs text-zinc-400 font-mono">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share details about your project, timeline, or questions..."
                  className="clean-input resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full text-xs sm:text-sm py-2.5 disabled:opacity-50"
              >
                <span>{isSubmitting ? "Sending..." : "Send message"}</span>
              </button>

              {submitted && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs text-center flex items-center justify-center gap-2">
                  <Check size={14} />
                  <span>Message sent successfully. I will respond to your email soon.</span>
                </div>
              )}

              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center">
                  <span>{errorMsg}</span>
                </div>
              )}
            </form>
          </div>

          {/* Direct channels sidebar */}
          <div className="space-y-4">
            <div className="clean-card p-6 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold">
                Direct Channels
              </h3>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-zinc-500 block mb-1">Email</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={`mailto:${selfData.email}`}
                      className="text-zinc-200 hover:text-white transition-colors font-mono"
                    >
                      {selfData.email}
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="text-zinc-500 hover:text-white p-1"
                      title="Copy email address"
                    >
                      {copiedEmail ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-zinc-500 block mb-1">WhatsApp</span>
                  <a
                    href={selfData.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 transition-colors font-mono flex items-center gap-1"
                  >
                    <span>+977 9822228722</span>
                    <ArrowUpRight size={11} />
                  </a>
                </div>

                <div>
                  <span className="text-zinc-500 block mb-1">Location</span>
                  <span className="text-zinc-300">Lalitpur &amp; Kathmandu, Nepal</span>
                </div>
              </div>
            </div>

            <div className="clean-card p-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                Availability
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed font-light">
                Open for selected freelance contracts, technical consulting, and software engineering opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
