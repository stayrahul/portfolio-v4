import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { generateStructuredData } from "@/lib/structuredData";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rahul.rest"),
  title: {
    default: "Rahul Kushwaha (@stayrahul) — Full-Stack Developer & Software Engineer",
    template: "%s | Rahul Kushwaha (@stayrahul)",
  },
  description:
    "Official portfolio of Rahul Kushwaha (@stayrahul). Full-stack developer and BCSIT undergraduate at Quest International College, Lalitpur (CCRC alumnus). Features commercial platforms, open-source utilities, and collaborations with Sushant Kushwaha.",
  keywords: [
    "Rahul Kushwaha",
    "stayrahul",
    "Sushant Kushwaha",
    "who is stayrahul",
    "who is Rahul Kushwaha",
    "who is Sushant Kushwaha",
    "Rahul Kushwaha Nepal",
    "stayrahul developer",
    "Sushant Kushwaha developer",
    "Rahul Kushwaha Sushant Kushwaha",
    "stayrahul portfolio",
    "Rahul Kushwaha portfolio",
    "stay_rahul",
    "www.rahul.rest",
    "rahul.rest",
    "Quest International College BCSIT",
    "Quest College Gwarko",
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
    { name: "Rahul Kushwaha (stayrahul)", url: "https://www.rahul.rest" },
    { name: "Sushant Kushwaha", url: "https://www.rahul.rest" }
  ],
  creator: "Rahul Kushwaha (@stayrahul)",
  publisher: "stayrahul",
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
    title: "Rahul Kushwaha (@stayrahul) — Full-Stack Developer & Software Engineer",
    description:
      "Official portfolio of Rahul Kushwaha (@stayrahul) — Full-stack developer and BCSIT student at Quest International College. Explore production builds, open-source software, and collaborations with Sushant Kushwaha.",
    siteName: "Rahul Kushwaha (stayrahul)",
    images: [
      {
        url: "/profile.png",
        width: 1200,
        height: 630,
        alt: "Rahul Kushwaha — stayrahul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Kushwaha (@stayrahul) — Full-Stack Developer",
    description: "Official portfolio of Rahul Kushwaha (@stayrahul). Building software with purpose and precision in Nepal.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = generateStructuredData();

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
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
        className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased bg-[#09090b] text-zinc-100 font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
