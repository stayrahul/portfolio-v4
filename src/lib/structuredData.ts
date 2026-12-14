import { selfData, projectsData, educationData, skillsData, faqsData } from "@/data/portfolioData";

export function generateStructuredData() {
  const baseUrl = "https://www.rahul.rest";

  const personSchema = {
    "@type": "Person",
    "@id": `${baseUrl}/#person`,
    name: "Sushant Kushwaha",
    alternateName: [
      "Rahul Kushwaha",
      "stayrahul",
      "stay_rahul",
      "@stayrahul",
      "Rahul",
      "Sushant",
      "Sushant (Rahul) Kushwaha",
      "Sushant Kushwaha Nepal",
      "Rahul Kushwaha Nepal",
      "Sushant Kushwaha Developer",
      "Rahul Kushwaha Developer",
    ],
    givenName: "Sushant",
    additionalName: "Rahul",
    familyName: "Kushwaha",
    identifier: "stayrahul",
    url: baseUrl,
    mainEntityOfPage: baseUrl,
    image: `${baseUrl}/profile.png`,
    jobTitle: "BCSIT Undergraduate & Full-Stack Developer",
    homeLocation: {
      "@type": "Place",
      name: "Simraungadh, Bara & Hetauda, Makwanpur, Nepal",
    },
    workLocation: {
      "@type": "Place",
      name: "Gwarko, Lalitpur & Kathmandu, Nepal",
    },
    seeks: {
      "@type": "Demand",
      name: "Software Engineering Internships & Freelance Web Development",
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "Full-Stack Developer",
      occupationLocation: {
        "@type": "Country",
        name: "Nepal",
      },
      skills: skillsData.join(", "),
    },
    description:
      "Sushant Kushwaha (also known as Rahul Kushwaha, @stayrahul) is a BCSIT undergraduate & full-stack developer based in Lalitpur & Kathmandu, Nepal. He builds fast, practical web applications, civic portals, and developer tools using Next.js, TypeScript, Node.js, and PostgreSQL.",
    disambiguatingDescription:
      "Official personal identity and developer portfolio of Sushant Kushwaha, a.k.a. Rahul Kushwaha (@stayrahul), at https://www.rahul.rest.",
    email: selfData.email,
    telephone: selfData.phone,
    gender: "Male",
    nationality: {
      "@type": "Country",
      name: "Nepal",
    },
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
    sameAs: [
      selfData.socials.github,
      selfData.socials.instagram,
      selfData.socials.facebook,
      selfData.socials.linkedin,
      selfData.socials.twitter,
      "https://x.com/stayrahul",
      selfData.socials.tiktok,
      "https://www.rahul.rest",
      "https://rahul.rest",
      "https://www.sushantkushwaha.com.np",
    ],
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Full-Stack Web Development",
          description: "Next.js, React, TypeScript, Node.js, and PostgreSQL web applications.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Software Engineering Internships & Freelance Projects",
          description: "Available for internships, freelance web apps, and client portals.",
        },
      },
    ],
    knowsAbout: [
      ...skillsData,
      "Full-Stack Web Development",
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "MongoDB",
      "Node.js",
      "Tailwind CSS",
      "Computer Science (BCSIT)",
    ],
  };

  const websiteSchema = {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Sushant Kushwaha (Rahul Kushwaha / @stayrahul)",
    alternateName: [
      "Sushant Kushwaha Portfolio",
      "Rahul Kushwaha Portfolio",
      "stayrahul",
      "rahul.rest",
      "www.rahul.rest",
    ],
    description:
      "Official portfolio of Sushant Kushwaha (a.k.a. Rahul Kushwaha, @stayrahul) — BCSIT undergraduate & full-stack developer in Nepal.",
    publisher: { "@id": `${baseUrl}/#person` },
    author: { "@id": `${baseUrl}/#person` },
    inLanguage: "en-US",
  };

  const profilePageSchema = {
    "@type": "ProfilePage",
    "@id": `${baseUrl}/#profilepage`,
    url: baseUrl,
    name: "Sushant Kushwaha (Rahul Kushwaha • @stayrahul)",
    description:
      "Official profile, projects, education, and contact information for Sushant Kushwaha (@stayrahul).",
    mainEntity: { "@id": `${baseUrl}/#person` },
  };

  const itemListSchema = {
    "@type": "ItemList",
    "@id": `${baseUrl}/#projects`,
    name: "Projects by Sushant Kushwaha (@stayrahul)",
    description: "Web applications, client portals, and tools built by Sushant Kushwaha.",
    numberOfItems: projectsData.length,
    itemListElement: projectsData.map((project, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.longDes || project.des,
        url: project.link,
        ...(project.sourceCode ? { codeRepository: project.sourceCode } : {}),
        ...(project.year ? { datePublished: project.year } : {}),
        ...(project.tags ? { keywords: project.tags.join(", ") } : {}),
        ...(project.features ? { featureList: project.features } : {}),
        image: project.img ? `${baseUrl}${project.img}` : `${baseUrl}/profile.png`,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        author: { "@id": `${baseUrl}/#person` },
      },
    })),
  };

  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${baseUrl}/#faq`,
    mainEntity: faqsData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema,
      websiteSchema,
      profilePageSchema,
      itemListSchema,
      faqSchema,
    ],
  };
}
