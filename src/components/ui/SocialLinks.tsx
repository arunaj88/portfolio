import { profile } from "@/data/resume";
import { GitHubIcon, LinkedInIcon } from "./icons";

/** Renders only the social links that have a URL configured in src/data/resume.ts. */
export function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    { href: profile.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: profile.social.github, label: "GitHub", Icon: GitHubIcon },
  ].filter((l) => l.href.trim().length > 0);

  if (links.length === 0) return null;

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${profile.name} on ${label} (opens in a new tab)`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
