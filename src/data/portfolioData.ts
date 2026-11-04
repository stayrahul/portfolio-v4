export interface Project {
  id: number;
  title: string;
  des: string;
  longDes?: string;
  img: string;
  iconLists: string[];
  link: string;
  sourceCode?: string;
  tags?: string[];
  category?: "Flagship" | "Commercial" | "AI & Web Apps" | "Portfolio";
  features?: string[];
  metrics?: string;
  year?: string;
  status?: "Active / In Development" | "Active Build" | "Live" | "Completed" | "Milestone";
}

export interface EducationItem {
  id: number;
  degree: string;
  institution: string;
  institutionUrl?: string;
  location: string;
  period: string;
  status: string;
  description: string;
  highlights: string[];
  skills: string[];
}

export interface JourneyMilestone {
  id: number;
  period: string;
  role: string;
  companyOrFocus: string;
  description: string;
  highlights: string[];
  tech: string[];
}

export interface StatItem {
  id: number;
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
}

export const selfData = {
  name: "Sushant Kushwaha",
  officialName: "Sushant Kushwaha",
  previousName: "Rahul Kushwaha",
  combinedName: "Sushant Kushwaha (Rahul Kushwaha)",
  handle: "stayrahul",
  alias: "stayrahul",
  fullName: "Sushant Kushwaha (Rahul Kushwaha / stayrahul)",
  roles: [
    "Full-Stack Software Engineer",
    "Interface Designer",
    "Systems Builder",
    "BCSIT Undergraduate"
  ],
  bio: "Sushant Kushwaha (formerly Rahul Kushwaha, online handle @stayrahul) is a full-stack engineer and interface designer based in Nepal, currently pursuing BCSIT at Quest International College, Lalitpur. He crafts thoughtful web systems and high-performance digital products with disciplined engineering and accessible interfaces.",
  email: "rahul7926963@gmail.com",
  phone: "+977 9822228722",
  socials: {
    github: "https://github.com/stayrahul",
    linkedin: "https://linkedin.com/in/rahulkushwaha",
    twitter: "https://twitter.com/stay_rahul",
    instagram: "https://instagram.com/stayrahul",
    facebook: "https://facebook.com/stayrahul",
    tiktok: "https://tiktok.com/@stayrahul",
    whatsapp: "https://wa.me/9779822228722"
  },
  location: "Gwarko, Lalitpur & Kathmandu, Nepal",
  hometown: "Simraungadh, Bara / Hetauda, Nepal",
  resume: "https://github.com/stayrahul",
  availableForWork: true,
  educationSummary: "BCSIT (2026 — Present) at Quest International College (Gwarko, Lalitpur) • Class 11 & 12 — Science (2024 — 2026) at Capital College and Research Centre (Kathmandu) • Class 9 to Class 10 (Completed in 2024) at Adhunik Rastriya Secondary School (Hetauda)"
};

export const educationData: EducationItem[] = [
  {
    id: 1,
    degree: "BCSIT (Bachelor of Computer Science & Information Technology)",
    institution: "Quest International College",
    institutionUrl: "https://quest.edu.np/",
    location: "Gwarko, Lalitpur, Nepal",
    period: "2026 — Present",
    status: "Currently Pursuing (Undergraduate)",
    description: "Deepening practical and theoretical mastery of computer science, modern software architecture, database management systems, data structures, and advanced cloud technologies.",
    highlights: [
      "Affiliated with Pokhara University",
      "Specializing in Modern Web Architectures & Full-Stack Systems",
      "Active participant in technical symposiums, hackathons & developer circles"
    ],
    skills: ["Software Engineering", "Data Structures", "DBMS", "Computer Networks", "Web Systems"]
  },
  {
    id: 2,
    degree: "Class 11 & 12 — Science",
    institution: "Capital College and Research Centre",
    institutionUrl: "https://ccrc.edu.np/",
    location: "Kathmandu, Nepal",
    period: "2024 — 2026",
    status: "Completed (+2 Science)",
    description: "Rigorous higher-secondary curriculum focused on core sciences and computing. Developed rigorous problem-solving logic, algorithmic foundations, and mathematics.",
    highlights: [
      "Graduated from Capital College and Research Centre (CCRC), Kathmandu",
      "Focused on C/C++ programming and computational logic",
      "Advanced studies in Mathematics and Physics",
      "Built early web projects and discovered passion for creative coding & full-stack development"
    ],
    skills: ["C/C++", "Algorithmic Logic", "Advanced Mathematics", "Physics", "Computer Fundamentals"]
  },
  {
    id: 3,
    degree: "Class 9 to Class 10 (SEE)",
    institution: "Adhunik Rastriya Secondary School",
    institutionUrl: "https://schooladhunik.edu.np/",
    location: "Hetauda, Makwanpur, Nepal",
    period: "Completed in 2024",
    status: "Completed in 2024 (SEE)",
    description: "Secondary school education building foundational academic excellence in science, mathematics, and early computer literacy.",
    highlights: [
      "Completed Class 9 to Class 10 Secondary Education Examination (SEE) in 2024",
      "Adhunik Rastriya Secondary School, Hetauda",
      "Demonstrated early talent in mathematics, logical reasoning, and computer fundamentals",
      "Formative era sparking the journey into coding and digital creation"
    ],
    skills: ["Mathematics", "Science", "Computer Literacy", "Analytical Thinking"]
  }
];

export const statsData: StatItem[] = [
  {
    id: 1,
    value: "16+",
    label: "Projects Built",
    subtext: "Commercial client portals, full-stack systems, and utilities",
    iconName: "Code2"
  },
  {
    id: 2,
    value: "BCSIT",
    label: "Undergraduate",
    subtext: "Quest International College, affiliated with Pokhara University",
    iconName: "Sparkles"
  },
  {
    id: 3,
    value: "2+ Yrs",
    label: "Hands-on Experience",
    subtext: "Building with React, Next.js, Node.js, and TypeScript",
    iconName: "Layers"
  },
  {
    id: 4,
    value: "100%",
    label: "Design-Minded",
    subtext: "Responsive, accessible, and fast by default",
    iconName: "Zap"
  }
];

export const skillsData = [
  "React.js", "Next.js", "TypeScript", "Tailwind CSS", 
  "Framer Motion", "Node.js", "MongoDB", "Express.js", 
  "JavaScript", "HTML5", "CSS3", "Git", "Figma", "PostgreSQL", "REST APIs"
];

export const experienceData = [
  { id: 1, title: "Full-Stack Web Development" },
  { id: 2, title: "UI/UX & Design Systems" },
  { id: 3, title: "Next.js & React Architecture" },
  { id: 4, title: "REST APIs & Databases" },
  { id: 5, title: "Performance & Accessibility" },
  { id: 6, title: "Open Source Collaboration" },
  { id: 7, title: "Client Web Solutions" },
  { id: 8, title: "Computer Science (BCSIT)" }
];

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 1,
    period: "2025 — Present",
    role: "Creative Developer",
    companyOrFocus: "Portfolio v4 & AI Prototypes",
    description: "Building focused web experiences with Next.js, Tailwind CSS, Framer Motion, and a close attention to interaction design.",
    highlights: [
      "Crafted digital products with useful motion and distinct visual direction",
      "Worked through rapid design and development iterations",
      "Engineered responsive, accessible interfaces with careful finishing details"
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Gemini AI"]
  },
  {
    id: 2,
    period: "2024 — 2025",
    role: "Frontend Engineer & UI Specialist",
    companyOrFocus: "Client Ventures & Commercial Brand Hubs",
    description: "Delivered digital experiences for regional businesses and events including Ice & Fire Cafe, Octave Event, and commercial wholesale portals.",
    highlights: [
      "Built custom interactive storefronts with dynamic brand aesthetics and menu displays",
      "Enhanced mobile usability, elevating user engagement and customer inquiries",
      "Engineered automated asset capture and dynamic screenshot pipelines"
    ],
    tech: ["React.js", "Next.js", "Tailwind CSS", "Node.js", "Puppeteer"]
  },
  {
    id: 3,
    period: "2023 — 2024",
    role: "Full-Stack Web Explorer",
    companyOrFocus: "Open Source & Collaborative Ecosystems",
    description: "Explored modern JavaScript/TypeScript paradigms, cloud deployment architectures, real-time communication, and responsive interface systems.",
    highlights: [
      "Constructed multi-version portfolio experiments iterating on performance & visual flair",
      "Designed conversational AI chatbots with real-time streaming interfaces",
      "Published active open-source projects on GitHub with structured documentation"
    ],
    tech: ["JavaScript", "HTML5/CSS3", "React", "Express.js", "MongoDB", "Git"]
  }
];

export const projectsData: Project[] = [
  {
    id: 1,
    title: "Portfolio v4",
    des: "A personal portfolio for presenting work, process, and experiments with a responsive Next.js interface.",
    longDes: "An evolving personal site focused on clear project storytelling, polished interactions, and an approachable browsing experience.",
    img: "/portfolio4.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/fm.svg"],
    link: "https://stayrahul.vercel.app",
    sourceCode: "https://github.com/stayrahul/portfolio-v4",
    category: "Flagship",
    status: "Active / In Development",
    tags: ["Personal", "Next.js", "TypeScript", "Tailwind CSS"],
    features: [
      "Responsive layout with clean typographic hierarchy",
      "Comprehensive project showcase with live demos and repository links",
      "Accessible keyboard navigation and high-contrast dark theme",
      "Academic and career milestones timeline"
    ],
    metrics: "Optimized for fast static delivery and 100% lighthouse performance",
    year: "2026"
  },
  {
    id: 2,
    title: "Simraungadh App (Civic & Heritage Smart Portal)",
    des: "Cultural heritage, municipal notices, local trade directory, and civic connectivity platform for the historic city of Simraungadh.",
    longDes: "An all-in-one digital portal designed for Simraungadh (Bara, Nepal). Features include historical monument guides (Ranivas Temple, ancient ruins), local business directories, emergency contacts, civic grievance reporting, and municipal news updates.",
    img: "/simraungadh-app.jpg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/re.svg"],
    link: "https://simraungadh.vercel.app",
    sourceCode: "https://github.com/stayrahul/simraungadh-app",
    category: "Commercial",
    status: "Active Build",
    tags: ["Active Build", "Civic Tech", "Simraungadh", "Next.js"],
    features: [
      "Interactive historical monuments & heritage exploration map",
      "Local business directory & commerce marketplace",
      "Municipal announcements & civic grievance ticketing",
      "Bilingual support (Nepali & English) with offline caching"
    ],
    metrics: "Targeting 10,000+ residents & cultural tourists across Bara",
    year: "2026"
  },
  {
    id: 3,
    title: "Hostel Management App (Smart ERP)",
    des: "Full-stack ERP system for student hostels: automated room allocation, fee ledger, mess tracking, and warden administration.",
    longDes: "A comprehensive digital administration system for student hostels and boarding residences. Solves room allocation chaos, tracks fee payments and balances with PDF receipts, automates mess meal planning and grocery inventory, and provides an instant grievance desk.",
    img: "/hostel-mgmt.jpg",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/node1.svg"],
    link: "https://hostel-mgmt.vercel.app",
    sourceCode: "https://github.com/stayrahul/hostel-management-app",
    category: "Commercial",
    status: "Active Build",
    tags: ["Active Build", "ERP", "Management", "Full-Stack"],
    features: [
      "Visual room & bed allocation matrix with occupancy analytics",
      "Automated fee billing, fine calculations, and invoice exports",
      "Daily mess meal attendance logging & meal count forecasting",
      "Student leave pass request workflow & warden authorization"
    ],
    metrics: "Designed to reduce administrative workload by over 70%",
    year: "2026"
  },
  {
    id: 4,
    title: "Face ID for Mac (Biometric Security Suite)",
    des: "Biometric facial recognition lock and authentication engine for macOS, running local neural embeddings for instant unlock.",
    longDes: "A native-feeling biometric facial authentication utility tailored for macOS. Utilizing local machine learning models via CoreML and OpenCV, it leverages the built-in FaceTime HD camera to recognize owner face embeddings, unlock the screen in milliseconds, lock sensitive apps, and snap intruder photos upon unauthorized access.",
    img: "/faceid-mac.jpg",
    iconLists: ["/c.svg", "/ts.svg", "/git.svg", "/node1.svg"],
    link: "https://github.com/stayrahul/face-id-mac",
    sourceCode: "https://github.com/stayrahul/face-id-mac",
    category: "AI & Web Apps",
    status: "Active Build",
    tags: ["Active Build", "macOS", "AI", "Biometrics", "CoreML"],
    features: [
      "Ultra-fast local facial landmark detection & cosine similarity matching",
      "Automatic hands-free screen unlock on user presence detection",
      "Intruder snapshot capture with timestamp logging",
      "Privacy-first: 100% on-device processing with zero cloud data transmission"
    ],
    metrics: "Sub-350ms verification with Apple Silicon Neural Engine acceleration",
    year: "2026"
  },
  {
    id: 5,
    title: "PocketOps (Mobile-First Cloud & DevOps Telemetry)",
    des: "Real-time DevOps and server telemetry monitor in your pocket. Track Docker containers, CPU/RAM spikes, and trigger deployments on the go.",
    longDes: "A responsive, high-velocity infrastructure telemetry and server management client built for engineers. Connects to Docker daemons, Linux servers, and cloud endpoints via lightweight agents, providing live resource telemetry, instant downtime alerts, container restart controls, and webhook deployment triggers.",
    img: "/pocketops.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/node1.svg"],
    link: "https://pocketops.vercel.app",
    sourceCode: "https://github.com/stayrahul/pocketops",
    category: "AI & Web Apps",
    status: "Active Build",
    tags: ["Active Build", "DevOps", "Monitoring", "Cloud", "Containers"],
    features: [
      "Live WebSocket stream of server CPU, RAM, disk, and network I/O",
      "Docker container lifecycle control (start, stop, restart, view logs)",
      "Instant webhook trigger for GitHub Actions and production deploy pipelines",
      "Threshold alert push notifications for sudden downtime or latency spikes"
    ],
    metrics: "Low-overhead telemetry consuming under 12MB RAM on host server",
    year: "2026"
  },
  {
    id: 6,
    title: "Ice & Fire Cafe",
    des: "Experience an exquisite culinary journey where bold spices meet comforting classics. Handcrafted daily in the heart of Simraungadh.",
    longDes: "A bespoke culinary website built for Ice & Fire Cafe in Simraungadh, designed to reflect the warmth, spices, and cozy ambiance of the restaurant.",
    img: "/iceandfire.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
    link: "https://iceandfirecafe.vercel.app",
    sourceCode: "https://github.com/stayrahul/iceandfirecafe",
    category: "Commercial",
    status: "Live",
    tags: ["Commercial", "E-Commerce", "Branding"],
    features: [
      "Dynamic interactive menu with rich imagery",
      "Mobile-optimized order and inquiry contact pipeline",
      "Fast static rendering with sub-second page loads"
    ],
    metrics: "Over 5,000+ local views generated",
    year: "2025"
  },
  {
    id: 7,
    title: "ChatBot AI (Conversational Intelligence)",
    des: "A conversational AI chatbot using natural language understanding. Built with modern web tools and deployed for real-time interaction.",
    longDes: "An intelligent generative AI conversational interface with streaming markdown responses, session management, and contextual knowledge integration.",
    img: "/chatbot-ai.png",
    iconLists: ["/re.svg", "/git.svg", "/node1.svg", "/tail.svg"],
    link: "https://my-awesome-chatbot-two-xi.vercel.app",
    sourceCode: "https://github.com/stayrahul/ChatBot",
    category: "AI & Web Apps",
    status: "Live",
    tags: ["AI", "GenAI", "Chatbot", "Streaming"],
    features: [
      "Real-time token streaming with typing animation",
      "Context-aware response reasoning",
      "Prompt preset suggestions and history storage"
    ],
    metrics: "Sub-200ms latency on edge runtimes",
    year: "2024"
  },
  {
    id: 8,
    title: "Octave Tech & Esports Event",
    des: "Empowering youth through tech & esports. Operating under Runway Career Connect—Nepal's largest youth career mentorship platform.",
    longDes: "High-energy event landing page engineered for the Octave Tech & Esports tournament, integrating dynamic tournament schedules, registration forms, and sponsor showcases.",
    img: "/octave-event.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg"],
    link: "https://octave-event.vercel.app",
    sourceCode: "https://github.com/stayrahul/octave-event",
    category: "Commercial",
    status: "Completed",
    tags: ["Esports", "Event", "Community"],
    features: [
      "Dynamic tournament bracket overview and schedule countdown",
      "Interactive attendee registration flow",
      "Sponsor and mentor tribute showcase"
    ],
    metrics: "Supported 500+ tournament participants",
    year: "2024"
  },
  {
    id: 9,
    title: "Portfolio 3.0 (Titan Terminal)",
    des: "A real-time collaborative hub with instant file synchronization and multi-user presence. Built for seamless team productivity.",
    longDes: "An ambitious portfolio experiment combining real-time collaboration concepts, smooth fluid animations, and a customized dark neon cyber aesthetic.",
    img: "/portfolio3-titan.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/c.svg"],
    link: "https://portfolio-3-0-liart.vercel.app",
    sourceCode: "https://github.com/stayrahul/Portfolio-3.0",
    category: "Portfolio",
    status: "Completed",
    tags: ["Next.js", "Collaboration", "Animation", "Convex"],
    features: [
      "Real-time synchronized interactive modules",
      "Ultra-fluid spring physics using Framer Motion",
      "Glassmorphic visual hierarchy with custom SVG spotlights"
    ],
    metrics: "100% PageSpeed Best Practices score",
    year: "2025"
  },
  {
    id: 10,
    title: "Rabindra Store (B2B Wholesale Portal)",
    des: "Premium Wholesale for Local Business. The leading wholesale supplier for premium goods in Simraungadh.",
    longDes: "A modern B2B wholesale platform allowing local retail stores to browse catalog products, request bulk quotes, and connect with warehouse logistics.",
    img: "/rabindra-store-full.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg"],
    link: "https://rabindra-store.vercel.app",
    sourceCode: "https://github.com/stayrahul/rabindra-store",
    category: "Commercial",
    status: "Live",
    tags: ["Wholesale", "B2B", "Commerce"],
    features: [
      "Structured product catalog organized by category",
      "Quick WhatsApp bulk order routing",
      "Fast low-bandwidth mobile optimization"
    ],
    metrics: "Streamlined wholesale ordering for 40+ local merchants",
    year: "2024"
  },
  {
    id: 11,
    title: "HD Movie Hub (Cinematic Streaming UI)",
    des: "A movie streaming platform interface with high-quality streaming UI and custom branding elements.",
    longDes: "A sleek streaming UI designed for cinematic content discovery, featuring hero banners, trailer preview modals, category filters, and rating badges.",
    img: "/hdmoviehub.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg"],
    link: "https://hdmovieshub.vercel.app",
    sourceCode: "https://github.com/stayrahul/hdmoviehub",
    category: "AI & Web Apps",
    status: "Live",
    tags: ["Entertainment", "Media Streaming", "UI/UX"],
    features: [
      "Cinematic poster layouts with smooth hover reveal effects",
      "Real-time search and filter by genre and release date",
      "Custom responsive media player preview integration"
    ],
    metrics: "Instantaneous client-side filtering",
    year: "2024"
  },
  {
    id: 12,
    title: "Rabindra Kushwaha - Strategic Portfolio",
    des: "Strategic Visionary building scalable businesses. Managing regional investments and driving growth across commercial portfolios.",
    longDes: "Executive showcase website highlighting regional investment projects, commercial developments, and strategic management portfolios.",
    img: "/rabindra-vercel.png",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/php.svg"],
    link: "https://www.rabindrakushwaha.com.np/",
    sourceCode: "https://github.com/stayrahul/rabindrakushwaha",
    category: "Commercial",
    status: "Live",
    tags: ["Executive", "Corporate", "Portfolio"],
    features: [
      "Executive biography and leadership philosophy",
      "Investment venture highlights and achievements",
      "Custom domain configuration with SSL"
    ],
    metrics: "Official digital presence for regional business leadership",
    year: "2024"
  },
  {
    id: 13,
    title: "Code-Create-Inspire (Sushant Platform)",
    des: "A modern developer platform and engineering portfolio crafted under the official identity Sushant Kushwaha, featuring responsive interfaces and performance-focused architecture.",
    longDes: "A customized personal brand platform engineered by Sushant Kushwaha, showcasing interactive project previews, clean typography, system design case studies, and fast contact routing.",
    img: "/portfolio3.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/git.svg"],
    link: "https://www.sushantkushwaha.com.np/",
    sourceCode: "https://github.com/stayrahul/stayrahul1",
    category: "Portfolio",
    status: "Live",
    tags: ["Sushant Kushwaha", "Rahul Kushwaha", "stayrahul", "Personal Brand", "Portfolio", "Next.js"],
    features: [
      "Full responsive grid system across mobile and desktop",
      "Interactive project previews with external links",
      "Polished contact integration and performance optimization"
    ],
    metrics: "Official personal portfolio hub under sushantkushwaha.com.np",
    year: "2024"
  },
  {
    id: 14,
    title: "Portfolio 2.0 (MERN & Audio Platform)",
    des: "MERN-stack portfolio platform integrating generative AI concepts with secure authentication and modern dashboard design.",
    longDes: "The second major iteration of the portfolio platform, incorporating MongoDB database schemas, Clerk authentication, and audio generative exploration.",
    img: "/portfolio2-real.png",
    iconLists: ["/re.svg", "/tail.svg", "/node1.svg", "/git.svg"],
    link: "https://stayrahul-v2.vercel.app",
    sourceCode: "https://github.com/stayrahul/portfolio-v2",
    category: "Portfolio",
    status: "Milestone",
    tags: ["MERN", "Authentication", "MongoDB", "Express"],
    features: [
      "MongoDB database integration for dynamic content",
      "Clerk secure user authentication",
      "Interactive component bento grid"
    ],
    metrics: "Pioneered interactive bento layouts",
    year: "2024"
  },
  {
    id: 15,
    title: "Portfolio 1.0 (The Genesis)",
    des: "The original foundational portfolio site that launched the coding journey. Clean, focused on core web vitals and responsive layouts.",
    longDes: "The Genesis edition marking the official start of Rahul Kushwaha's development career, built with clean HTML5 semantic structure, modern CSS, and vanilla JS.",
    img: "/portfolio1.png",
    iconLists: ["/html.svg", "/css.svg", "/js.svg", "/re.svg"],
    link: "https://stayrahul.me/",
    sourceCode: "https://github.com/stayrahul/portfolio",
    category: "Portfolio",
    status: "Milestone",
    tags: ["Genesis", "HTML5", "CSS3", "JavaScript"],
    features: [
      "Ultra-lightweight static asset architecture",
      "Pixel-perfect responsive layout across all device viewports",
      "Clean semantic markup adhering to web standards"
    ],
    metrics: "The inception of the stayrahul digital brand",
    year: "2023"
  },
  {
    id: 16,
    title: "Gravitas — AI Reliability Runtime & Agent Skills",
    des: "Open-source engineering reliability runtime and Antigravity agent skills enforcing Claude-grade discipline on AI coding models.",
    longDes: "An open-source reliability runtime and skill system for AI coding agents (specifically optimized for Google Antigravity and OpenCode). Enforces six core engineering invariants: grounding before mutating, declared write scope, empirical verification after edits, and anti-hallucination completion gates.",
    img: "/portfolio4.png",
    iconLists: ["/ts.svg", "/next.svg", "/tail.svg", "/git.svg"],
    link: "https://github.com/udaysharmadev/Gravitas",
    sourceCode: "https://github.com/udaysharmadev/Gravitas",
    category: "AI & Web Apps",
    status: "Active Build",
    tags: ["Open Source", "Gravitas", "AI Runtime", "Antigravity", "Python", "TypeScript"],
    features: [
      "Six core invariants enforcing grounded reads and verified mutations",
      "Dynamic policy engine (gravitas decide) scaling planning to task risk",
      "Native Antigravity plugin with PreToolUse, PostToolUse, and Stop gate hooks",
      "Automated project validator discovery (ESLint, TSC, Jest, Vitest)",
      "Tamper-evident verification records gating completion"
    ],
    metrics: "Active open-source reliability runtime for autonomous coding agents",
    year: "2026"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Rabindra Kushwaha",
    role: "Founder & Managing Director",
    company: "Rabindra Store",
    quote: "Sushant engineered our wholesale business portal with meticulous attention to detail. The site is exceptionally fast, intuitive for our commercial buyers, and was delivered ahead of schedule."
  },
  {
    id: 2,
    name: "Ayush Shrestha",
    role: "Peer Full-Stack Developer",
    company: "Quest International College",
    quote: "Collaborating with Sushant on technical projects is always seamless. His discipline with Next.js, component architecture, and clean TypeScript code sets a high standard for our peer team."
  },
  {
    id: 3,
    name: "Lead Coordinator",
    role: "Event Director",
    company: "Octave Esports",
    quote: "Our tournament platform handled high registration volumes smoothly. The layout was responsive, resilient under peak traffic, and clearly communicated all event brackets and schedules."
  }
];

export const navItems = [
  { name: "Projects", link: "/projects" },
  { name: "Education", link: "/journey" },
  { name: "Skills", link: "/#skills" },
  { name: "Contact", link: "/contact" }
];

export const quickChatPrompts = [
  "Who is stayrahul?",
  "What is your education & college background?",
  "List all 15+ projects & active builds",
  "Tell me about Simraungadh App & Face ID for Mac",
  "What is your tech stack?",
  "How can I contact or hire you?"
];

export const faqsData = [
  {
    question: "Who is Sushant Kushwaha / Rahul Kushwaha / stayrahul?",
    answer: "Sushant Kushwaha (officially Sushant Kushwaha, formerly Rahul Kushwaha, known across developer communities as @stayrahul) is a full-stack software engineer and BCSIT undergraduate at Quest International College, Nepal. He engineers scalable web applications, robust backend systems, and high-craft interfaces."
  },
  {
    question: "What is Sushant's education background?",
    answer: "1. BCSIT (Bachelor of Computer Science & Information Technology, 2026 — Present) from Quest International College, Gwarko, Lalitpur (https://quest.edu.np/).\n2. Class 11 & 12 — Science (2024 — 2026) from Capital College and Research Centre (CCRC), Kathmandu (https://ccrc.edu.np/).\n3. Class 9 to Class 10 / SEE (Completed in 2024) from Adhunik Rastriya Secondary School, Hetauda (https://schooladhunik.edu.np/)."
  },
  {
    question: "What projects has Sushant / stayrahul built?",
    answer: "Sushant has engineered 15+ complete projects including active builds: Simraungadh App (Civic & Heritage Smart Portal), Hostel Management App (Smart ERP), Face ID for Mac (Biometric Security Suite), PocketOps (Cloud Telemetry Monitor), Portfolio v4 (Flagship 2026), Ice & Fire Cafe (Simraungadh), ChatBot AI, Octave Esports Event, Portfolio 3.0, Rabindra Store, HD Movie Hub, Strategic Portfolio for Rabindra, Code-Create-Inspire (Sushant Platform), Portfolio 2.0, and Portfolio 1.0 (The Genesis). Check the /projects page for all details!"
  },
  {
    question: "What is your tech stack?",
    answer: "Core stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Node.js, Express, PostgreSQL, MongoDB, and REST APIs."
  },
  {
    question: "Where are you located and how can I contact you?",
    answer: "Based in Gwarko, Lalitpur & Kathmandu, Nepal (origin: Simraungadh & Hetauda). You can reach Sushant directly via email at rahul7926963@gmail.com, WhatsApp (+977 9822228722), or via the /contact page form."
  }
];
