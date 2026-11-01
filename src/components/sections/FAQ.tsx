"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Who is Rahul Kushwaha (stayrahul)?",
    answer:
      "Rahul Kushwaha (known online as @stayrahul) is a Nepali full-stack software developer and computer science undergraduate studying BCSIT at Quest International College in Lalitpur, Nepal (affiliated with Pokhara University). He builds performant web applications, design systems, and practical digital tools with Next.js, React, TypeScript, and Node.js.",
  },
  {
    question: "Who is Sushant Kushwaha and how is he connected to Rahul?",
    answer:
      "Sushant Kushwaha is a software developer and creative collaborator who works alongside Rahul Kushwaha on web engineering initiatives, client platforms, and software projects, notably the Code-Create-Inspire platform.",
  },
  {
    question: "What is Rahul Kushwaha's educational qualification?",
    answer:
      "Rahul is currently pursuing his Bachelor of Computer Science & Information Technology (BCSIT) at Quest International College, Gwarko, Lalitpur (Pokhara University). He previously graduated from Capital College and Research Centre (CCRC), Kathmandu in +2 Science (2024–2026), and completed his Secondary Education Examination (SEE) at Adhunik Rastriya Secondary School, Hetauda in 2024.",
  },
  {
    question: "What major projects has Rahul Kushwaha engineered?",
    answer:
      "Key projects include the Simraungadh Civic & Heritage Portal, the Smart Hostel ERP System, Face ID for macOS, PocketOps DevOps telemetry monitor, Ice & Fire Cafe, Code-Create-Inspire (developed with Sushant Kushwaha), and Rabindra Store.",
  },
  {
    question: "How can I contact Rahul Kushwaha for freelance work or engineering roles?",
    answer:
      "You can reach Rahul directly via email at rahul7926963@gmail.com, message on WhatsApp at +977 9822228722, explore code repositories on GitHub (github.com/stayrahul), or submit the contact form on rahul.rest.",
  },
];

export const FAQ = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-16 md:py-24 border-b border-white/[0.06]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 mb-2">
            <HelpCircle size={14} className="text-zinc-500" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
            Knowledge &amp; Background
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            Common questions about Rahul Kushwaha, collaborator Sushant Kushwaha, and technical credentials.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between text-left gap-4 py-2 text-sm sm:text-base font-medium text-zinc-200 hover:text-white transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={16}
                    className={`text-zinc-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-white" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="pt-2 pb-3 text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
