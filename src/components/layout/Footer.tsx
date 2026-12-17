import { ArrowUp } from "lucide-react";
import { profile } from "@/data/resume";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-subtle sm:flex-row sm:px-8">
        <p>
          © {year} {profile.name}. Built with Next.js & Tailwind CSS.
        </p>
        <div className="flex items-center gap-3">
          <SocialLinks />
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-muted transition-colors hover:text-accent"
          >
            Back to top <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
