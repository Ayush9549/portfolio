import { FileText, Github, Linkedin, Mail, Twitter } from "lucide-react";
import { EMAIL_URL, GITHUB_URL, LINKEDIN_URL, RESUME_URL, X_URL } from "@/lib/links";

const socials = [
  { label: "Resume", href: RESUME_URL, Icon: FileText },
  { label: "GitHub", href: GITHUB_URL, Icon: Github },
  { label: "LinkedIn", href: LINKEDIN_URL, Icon: Linkedin },
  { label: "X (Twitter)", href: X_URL, Icon: Twitter },
  { label: "Email", href: EMAIL_URL, Icon: Mail },
];

export default function SocialDock() {
  return (
    <div className="fixed right-3 bottom-3 md:right-5 md:bottom-5 z-[90] flex flex-col gap-2">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={label}
          className="group relative w-9 h-9 md:w-11 md:h-11 rounded-full border border-line bg-[#0F172A]/90 backdrop-blur-md flex items-center justify-center text-white hover:bg-primary hover:border-accent hover:scale-110 transition-all duration-200"
        >
          <Icon size={17} />
          <span className="absolute right-full mr-2 whitespace-nowrap rounded-md border border-line bg-[#0F172A] px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-white opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200">
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}
