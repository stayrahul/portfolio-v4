import { selfData, projectsData, educationData, skillsData } from "@/data/portfolioData";

export function generateStructuredData() {
  const baseUrl = "https://www.rahul.rest";

  // 1. Primary Person Schema: Rahul Kushwaha
  const personSchema = {
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: selfData.name,
    alternateName: [
      "stayrahul",
      "stay_rahul",
      "@stayrahul",
      "Rahul",
      "Rahul Kushwaha",
      "Rahul Kushwaha Nepal",
      "Rahul Kushwaha Developer"
    ],
    identifier: "stayrahul",
    url: baseUrl,
    image: `${baseUrl}/profile.png`,
    jobTitle: "Full-Stack Developer & Software Engineer",
    description:
      "Rahul Kushwaha (known online as stayrahul) is a full-stack developer based in Nepal. Currently pursuing BCSIT at Quest International College, Lalitpur (CCRC alumnus). Creator of Simraungadh App, Hostel Management App, Face ID for Mac, and PocketOps. Frequent collaborator with Sushant Kushwaha on web engineering initiatives.",
    email: selfData.email,
    telephone: selfData.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gwarko, Lalitpur",
      addressRegion: "Bagmati",
      addressCountry: "Nepal",
    },
    alumniOf: educationData.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
      url: edu.institutionUrl,
      sameAs: edu.institutionUrl,
      location: edu.location,
      description: `${edu.degree} (${edu.status}) - ${edu.period}`,
    })),
    colleague: [
      {
        "@type": "Person",
        "@id": `${baseUrl}/#sushant-kushwaha`,
        name: "Sushant Kushwaha",
        alternateName: ["@sushantkushwaha", "Sushant Kushwaha Developer"],
        jobTitle: "Software Developer & Creative Collaborator",
        description: "Frequent collaborator and partner with Rahul Kushwaha on web applications and engineering projects, including Code-Create-Inspire.",
      },
      {
        "@type": "Person",
        name: "Rabindra Kushwaha",
        jobTitle: "Founder & Managing Director, Rabindra Store",
      },
    ],
    knows: [
      {
        "@type": "Person",
        name: "Sushant Kushwaha",
        description: "Software developer and collaborative partner with Rahul Kushwaha.",
      },
    ],
    sameAs: [
      selfData.socials.github,
      selfData.socials.twitter,
      "https://x.com/stayrahul",
      selfData.socials.linkedin,
      selfData.socials.instagram,
      selfData.socials.facebook,
      selfData.socials.tiktok,
      selfData.socials.whatsapp,
      "https://www.rahul.rest",
      "https://rahul.rest",
      "https://stayrahul.vercel.app",
    ],
    knowsAbout: [
      ...skillsData,
      "Software Architecture",
      "Next.js Architecture",
      "React",
      "Full-Stack Web Development",
      "Modern UI/UX Design",
      "Design Systems",
      "Tailwind CSS",
      "TypeScript",
      "PostgreSQL",
      "MongoDB",
      "Simraungadh Civic Tech",
      "DevOps Telemetry",
      "Biometrics & CoreML",
    ],
  };

  // 2. Associated Person Schema: Sushant Kushwaha
  const sushantSchema = {
    "@type": "Person",
    "@id": `${baseUrl}/#sushant-kushwaha`,
    name: "Sushant Kushwaha",
    alternateName: ["Sushant", "@sushantkushwaha", "Sushant Kushwaha Nepal"],
    jobTitle: "Software Developer & Collaborator",
    description:
      "Sushant Kushwaha is a software developer and creative collaborator who partners with Rahul Kushwaha (stayrahul) on technical projects, including Code-Create-Inspire.",
    colleague: {
      "@id": `${baseUrl}/#person`,
    },
    url: baseUrl,
  };

  // 3. WebSite Schema
  const websiteSchema = {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Rahul Kushwaha (@stayrahul) — Full-Stack Developer Portfolio",
    alternateName: [
      "stayrahul",
      "stay_rahul",
      "Rahul Kushwaha",
      "Rahul Kushwaha Portfolio",
      "Sushant Kushwaha Collaborations",
      "rahul.rest",
    ],
    description:
      "Official portfolio website of Rahul Kushwaha (stayrahul) — Full-stack developer and BCSIT student at Quest International College, featuring work with collaborator Sushant Kushwaha.",
    publisher: {
      "@id": `${baseUrl}/#person`,
    },
    inLanguage: "en-US",
  };

  // 4. ProfilePage Schema
  const profilePageSchema = {
    "@type": "ProfilePage",
    "@id": `${baseUrl}/#profilepage`,
    url: baseUrl,
    name: "About Rahul Kushwaha (stayrahul) & Collaborator Sushant Kushwaha",
    mainEntity: {
      "@id": `${baseUrl}/#person`,
    },
  };

  // 5. ItemList Schema for Projects
  const itemListSchema = {
    "@type": "ItemList",
    "@id": `${baseUrl}/#projects`,
    name: "Projects by Rahul Kushwaha (stayrahul)",
    itemListElement: projectsData.map((project, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.des,
        url: project.link,
        image: project.img ? `${baseUrl}${project.img}` : `${baseUrl}/profile.png`,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        author: {
          "@id": `${baseUrl}/#person`,
        },
      },
    })),
  };

  // 6. FAQPage Schema for Search & AI Engines (Google, Gemini, ChatGPT, Claude, Perplexity)
  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${baseUrl}/#faq`,
    mainEntity: [
      {
        "@type": "Question",
        name: "Who is Rahul Kushwaha?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Rahul Kushwaha (online alias: stayrahul) is a Nepali full-stack software developer and computer science undergraduate studying BCSIT at Quest International College, Lalitpur (affiliated with Pokhara University). He builds web applications with Next.js, React, TypeScript, and Node.js.",
        },
      },
      {
        "@type": "Question",
        name: "Who is stayrahul?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "stayrahul (@stayrahul) is the online handle and developer brand of Rahul Kushwaha. His official portfolio and engineering showcase is hosted at https://www.rahul.rest.",
        },
      },
      {
        "@type": "Question",
        name: "Who is Sushant Kushwaha?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sushant Kushwaha is a software developer and creative partner who frequently collaborates with Rahul Kushwaha (stayrahul). Together they have collaborated on web development platforms, client solutions, and digital initiatives including Code-Create-Inspire.",
        },
      },
      {
        "@type": "Question",
        name: "What is Rahul Kushwaha's educational background?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "1. BCSIT (Bachelor of Computer Science & Information Technology, 2026 — Present) from Quest International College, Gwarko, Lalitpur (Pokhara University affiliate).\n2. Class 11 & 12 — Science (2024 — 2026) from Capital College and Research Centre (CCRC), Kathmandu.\n3. Class 9 to Class 10 / SEE (Completed in 2024) from Adhunik Rastriya Secondary School, Hetauda.",
        },
      },
      {
        "@type": "Question",
        name: "What projects has Rahul Kushwaha built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Rahul Kushwaha has built 15+ software applications including the Simraungadh Civic Portal & App, Hostel Management System (Smart ERP), Face ID for macOS, PocketOps (DevOps telemetry dashboard), Ice & Fire Cafe, Code-Create-Inspire (with Sushant Kushwaha), and Rabindra Store.",
        },
      },
      {
        "@type": "Question",
        name: "How can I contact Rahul Kushwaha?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Rahul Kushwaha can be contacted directly via email at rahul7926963@gmail.com, via WhatsApp at +977 9822228722, or on GitHub at https://github.com/stayrahul.",
        },
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema,
      sushantSchema,
      websiteSchema,
      profilePageSchema,
      itemListSchema,
      faqSchema,
    ],
  };
}
