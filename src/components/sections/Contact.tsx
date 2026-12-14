"use client";

import { useState, FormEvent } from "react";
import { Check, Copy, ArrowUpRight, Mail } from "lucide-react";
import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";
import { selfData } from "@/data/portfolioData";
import { copyToClipboard } from "@/lib/clipboard";

interface ContactProps {
  isSimpleCTA?: boolean;
}

const topics = ["Internship", "Project", "Freelance", "Just saying hi"];

export const Contact = ({ isSimpleCTA = false }: ContactProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Project");
  const [messageText, setMessageText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyToClipboard(selfData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoFallbackUrl = `mailto:${selfData.email}?subject=${encodeURIComponent(
    `[Portfolio] ${topic} from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `From: ${name} (${email})\n\n${messageText}`
  )}`;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, topic, message: messageText }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        if (!data.smtpConfigured) {
          // Dispatch from browser with keepalive so FormSubmit completes even if the user navigates away
          void fetch("https://formsubmit.co/ajax/d16a7560095faf23cca6ebee410d1dad", {
            method: "POST",
            keepalive: true,
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({
              name,
              email,
              _replyto: email,
              _subject: `[Portfolio] ${topic} — from ${name}`,
              topic,
              message: messageText,
            }),
          }).catch(() => {});
        }
        setStatusMessage(data.message || `Message sent to ${selfData.email}.`);
        setName("");
        setEmail("");
        setMessageText("");
        return;
      }

      if (data?.activationRequired) {
        throw new Error(data.error);
      }

      // Direct browser FormSubmit fallback if server-side request couldn't reach FormSubmit
      const fsRes = await fetch("https://formsubmit.co/ajax/d16a7560095faf23cca6ebee410d1dad", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          _subject: `[Portfolio] ${topic} — from ${name}`,
          topic,
          message: messageText,
        }),
      });
      const fsData = await fsRes.json().catch(() => null);

      if (fsRes.ok && (fsData?.success === "true" || fsData?.success === true)) {
        setStatusMessage(`Message sent to ${selfData.email}.`);
        setName("");
        setEmail("");
        setMessageText("");
        return;
      }

      const fsMsg = typeof fsData?.message === "string" ? fsData.message : "";
      if (/activat/i.test(fsMsg)) {
        throw new Error(
          `Check ${selfData.email} for the FormSubmit activation email and click "Activate Form" once — or add GMAIL_APP_PASSWORD in .env.local.`
        );
      }

      throw new Error(data?.error || "Couldn't send automatically.");
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Couldn't send that. Try opening your email app below."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const formElement = (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!isSimpleCTA && (
        <div className="space-y-2">
          <span className="text-sm text-[var(--muted)] block">Topic</span>
          <div className="flex flex-wrap gap-1.5">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm transition-colors cursor-pointer ${
                  topic === t
                    ? "bg-[var(--foreground)] text-[var(--background)] font-medium"
                    : "bg-[var(--surface-alt)] text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor={isSimpleCTA ? "home-name" : "name"} className="text-sm text-[var(--muted)]">
            Name
          </label>
          <input
            id={isSimpleCTA ? "home-name" : "name"}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="clean-input"
          />
        </div>
        <div className="space-y-1.5">
          <label htmlFor={isSimpleCTA ? "home-email" : "email"} className="text-sm text-[var(--muted)]">
            Email
          </label>
          <input
            id={isSimpleCTA ? "home-email" : "email"}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="clean-input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={isSimpleCTA ? "home-message" : "message"} className="text-sm text-[var(--muted)]">
          Message
        </label>
        <textarea
          id={isSimpleCTA ? "home-message" : "message"}
          required
          rows={isSimpleCTA ? 4 : 6}
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="What's on your mind?"
          className="clean-input resize-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-50">
          {isSubmitting ? "Sending…" : "Send message"}
        </button>

        {errorMsg && (
          <a href={mailtoFallbackUrl} className="btn-secondary text-xs">
            <Mail size={14} /> Open in Email App
          </a>
        )}
      </div>

      {statusMessage && (
        <p className="text-sm text-[var(--status)] flex items-center gap-2">
          <Check size={15} className="shrink-0" />
          <span>{statusMessage}</span>
        </p>
      )}
      {errorMsg && <p className="text-sm text-red-400">{errorMsg}</p>}
    </form>
  );

  if (isSimpleCTA) {
    return (
      <section id="contact" className="py-16 md:py-24 border-t border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-5">
            <div className="eyebrow mb-3">Contact</div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--foreground)] leading-[1.1]">
              Got an idea, an internship, or just want to talk code?
            </h2>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${selfData.email}`}
                className="text-base sm:text-lg text-[var(--foreground)] underline decoration-[var(--accent)] decoration-2 underline-offset-[5px] hover:text-[var(--accent)] transition-colors break-all"
              >
                {selfData.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
                aria-label="Copy email"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-[var(--status)]" />
                    <span className="text-[var(--status)]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={selfData.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs"
              >
                <FaWhatsapp size={14} /> WhatsApp
              </a>
            </div>
          </div>

          <div className="md:col-span-7 card p-5 sm:p-7">{formElement}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="pb-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-7 card p-6 sm:p-8">{formElement}</div>

        <aside className="md:col-span-5 space-y-8 text-sm">
          <div>
            <div className="text-[var(--subtle)] mb-1.5">Email</div>
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${selfData.email}`}
                className="text-[var(--foreground)] hover:text-[var(--accent)] break-all"
              >
                {selfData.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
                aria-label="Copy email"
              >
                {copied ? <Check size={14} className="text-[var(--status)]" /> : <Copy size={14} />}
              </button>
            </div>
          </div>
          <div>
            <div className="text-[var(--subtle)] mb-1.5">WhatsApp</div>
            <a
              href={selfData.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--foreground)] hover:text-[var(--accent)] inline-flex items-center gap-1"
            >
              {selfData.phone} <ArrowUpRight size={13} />
            </a>
          </div>
          <div>
            <div className="text-[var(--subtle)] mb-1.5">Elsewhere</div>
            <div className="flex gap-4">
              <a
                href={selfData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--foreground)] hover:text-[var(--accent)] inline-flex items-center gap-1.5"
              >
                <FaGithub size={14} /> GitHub
              </a>
              <a
                href={selfData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--foreground)] hover:text-[var(--accent)] inline-flex items-center gap-1.5"
              >
                <FaLinkedin size={14} /> LinkedIn
              </a>
            </div>
          </div>
          <div>
            <div className="text-[var(--subtle)] mb-1.5">Based in</div>
            <div className="text-[var(--foreground)]">Lalitpur, Nepal (UTC+5:45)</div>
          </div>
        </aside>
      </div>
    </section>
  );
};
