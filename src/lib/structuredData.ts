import { selfData, projectsData, educationData, skillsData } from "@/data/portfolioData";

export function generateStructuredData() {
  const baseUrl = "https://www.rahul.rest";

  // 1. Primary Person Schema: Sushant Kushwaha (formerly Rahul Kushwaha / @stayrahul)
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
      "Sushant Kushwaha Software Engineer",
      "Rahul Kushwaha Software Engineer",
    ],
    givenName: "Sushant",
    additionalName: "Rahul",
    familyName: "Kushwaha",
    identifier: "stayrahul",
    url: baseUrl,
    image: `${baseUrl}/profile.png`,
    jobTitle: "Full-Stack Software Engineer & Product Designer",
    description:
      "Sushant Kushwaha (officially Sushant Kushwaha, formerly Rahul Kushwaha, widely recognized across developer communities as @stayrahul) is a Nepalese full-stack software engineer and BCSIT undergraduate at Quest International College, Lalitpur (affiliated with Pokhara University). He architects and develops scalable web systems, distributed APIs, and accessible digital interfaces.",
    disambiguatingDescription:
      "Official personal identity and engineering portfolio of Sushant Kushwaha, formerly known as Rahul Kushwaha, using the universal handle @stayrahul. Developer of Simraungadh Civic Portal, Hostel Management ERP, Face Recognition Attendance System, PocketOps, and Code-Create-Inspire.",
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
      "https://www.sushantkushwaha.com.np",
    ],
    knowsAbout: [
      ...skillsData,
      "Software Engineering",
      "Full-Stack Web Architecture",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Modern UI/UX Design",
      "Design Systems",
      "Tailwind CSS",
      "PostgreSQL",
      "MongoDB",
      "RESTful APIs",
      "Distributed Systems",
      "Computer Science (BCSIT)",
      "Simraungadh Civic Tech",
      "ERP Systems",
      "Biometrics & Authentication",
    ],
  };

  // 2. WebSite Schema
  const websiteSchema = {
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: "Sushant Kushwaha (Rahul Kushwaha / stayrahul)",
    alternateName: [
      "Sushant Kushwaha Portfolio",
      "Rahul Kushwaha Portfolio",
      "stayrahul",
      "stay_rahul",
      "Sushant Kushwaha",
      "Rahul Kushwaha",
      "rahul.rest",
      "www.rahul.rest",
      "sushantkushwaha.com.np",
    ],
    description:
      "Official portfolio website of Sushant Kushwaha (formerly Rahul Kushwaha, @stayrahul) — Full-stack software engineer and BCSIT student at Quest International College, Lalitpur, Nepal.",
    publisher: {
      "@id": `${baseUrl}/#person`,
    },
    author: {
      "@id": `${baseUrl}/#person`,
    },
    inLanguage: "en-US",
  };

  // 3. ProfilePage Schema
  const profilePageSchema = {
    "@type": "ProfilePage",
    "@id": `${baseUrl}/#profilepage`,
    url: baseUrl,
    name: "Sushant Kushwaha (formerly Rahul Kushwaha • @stayrahul) Portfolio",
    description:
      "Official professional profile, project showcase, and academic background of Sushant Kushwaha (Rahul Kushwaha / @stayrahul).",
    mainEntity: {
      "@id": `${baseUrl}/#person`,
    },
  };

  // 4. ItemList Schema for Projects
  const itemListSchema = {
    "@type": "ItemList",
    "@id": `${baseUrl}/#projects`,
    name: "Software Applications & Projects by Sushant Kushwaha (Rahul Kushwaha / @stayrahul)",
    description: "Production web applications, commercial portals, and systems developed by Sushant Kushwaha.",
    numberOfItems: projectsData.length,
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

  return {
    "@context": "https://schema.org",
    "@graph": [
      personSchema,
      websiteSchema,
      profilePageSchema,
      itemListSchema,
    ],
  };
}
