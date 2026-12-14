import { selfData } from "@/data/portfolioData";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

export const Footer = () => {
  const links = [
    { href: selfData.socials.github, icon: FaGithub, label: "GitHub" },
    { href: selfData.socials.linkedin, icon: FaLinkedin, label: "LinkedIn" },
    { href: selfData.socials.twitter, icon: FaTwitter, label: "Twitter" },
    { href: selfData.socials.instagram, icon: FaInstagram, label: "Instagram" },
  ];

  return (
    <footer className="border-t border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[var(--subtle)]">
        <p>
          © {new Date().getFullYear()} Sushant Kushwaha. Made in Nepal.
        </p>
        <div className="flex items-center gap-1">
          {links.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-2 rounded-full hover:text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
