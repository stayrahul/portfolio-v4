import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { generateStructuredData } from "@/lib/structuredData";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rahul.rest"),
  title: {
    default: "Sushant Kushwaha (Rahul Kushwaha / @stayrahul) — BCSIT Undergraduate & Full-Stack Developer",
    template: "%s | Sushant Kushwaha (Rahul Kushwaha / @stayrahul)",
  },
  description:
    "Official portfolio of Sushant Kushwaha (a.k.a. Rahul Kushwaha, @stayrahul) — BCSIT undergraduate & full-stack developer in Nepal building Next.js, TypeScript, and PostgreSQL web applications.",
  keywords: [
    "Sushant Kushwaha",
    "Rahul Kushwaha",
    "stayrahul",
    "Sushant Kushwaha Nepal",
    "Rahul Kushwaha Nepal",
    "who is Sushant Kushwaha",
    "who is Rahul Kushwaha",
    "who is stayrahul",
    "Sushant Kushwaha developer",
    "Rahul Kushwaha developer",
    "stayrahul developer",
    "Sushant Kushwaha portfolio",
    "Rahul Kushwaha portfolio",
    "stayrahul portfolio",
    "stay_rahul",
    "www.rahul.rest",
    "rahul.rest",
    "sushantkushwaha.com.np",
    "Quest International College BCSIT",
    "Quest College Gwarko Lalitpur",
    "Capital College and Research Center CCRC",
    "CCRC Kathmandu",
    "Adhunik Rastriya Secondary School Hetauda",
    "Simraungadh App",
    "Hostel Management App",
    "Face ID for Mac",
    "PocketOps",
    "Code-Create-Inspire",
    "Full-Stack Developer Nepal",
    "Next.js Developer Nepal",
    "React Developer Lalitpur",
    "Software Engineer Nepal"
  ],
  authors: [
    { name: "Sushant Kushwaha", url: "https://www.rahul.rest" },
    { name: "Rahul Kushwaha", url: "https://www.rahul.rest" },
    { name: "stayrahul", url: "https://github.com/stayrahul" }
  ],
  creator: "Sushant Kushwaha (Rahul Kushwaha / @stayrahul)",
  publisher: "Sushant Kushwaha",
  alternates: {
    canonical: "https://www.rahul.rest",
    languages: {
      "en-US": "https://www.rahul.rest",
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://www.rahul.rest",
    title: "Sushant Kushwaha (Rahul Kushwaha) — Full-Stack Engineer (@stayrahul)",
    description:
      "Official portfolio of Sushant Kushwaha (formerly Rahul Kushwaha, @stayrahul) — Full-stack engineer and BCSIT undergraduate at Quest International College. Explore 15+ production systems, engineering journey, and design architectures.",
    siteName: "Sushant Kushwaha (Rahul Kushwaha / @stayrahul)",
    images: [
      {
        url: "/profile.png",
        width: 1200,
        height: 630,
        alt: "Sushant Kushwaha (Rahul Kushwaha / @stayrahul)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sushant Kushwaha (Rahul Kushwaha) — Full-Stack Engineer (@stayrahul)",
    description: "Official portfolio of Sushant Kushwaha (formerly Rahul Kushwaha, @stayrahul). Building software with purpose and precision in Nepal.",
    creator: "@stay_rahul",
    site: "@stay_rahul",
    images: ["/profile.png"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "aIpOted6tQF9LBMSCdX0zG_Ew8s0W8B3DKBWcb6h8lg",
    other: {
      "msvalidate.01": "266565947ED990713A2E72B73D088D1E",
    },
  },
};

const themeInitScript = `
  (function () {
    try {
      var saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light') {
        document.documentElement.classList.add('light');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = generateStructuredData();

  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <meta
          name="google-site-verification"
          content="aIpOted6tQF9LBMSCdX0zG_Ew8s0W8B3DKBWcb6h8lg"
        />
        <meta
          name="msvalidate.01"
          content="266565947ED990713A2E72B73D088D1E"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)] font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
