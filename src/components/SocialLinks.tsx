import { Github, Linkedin, Mail } from "lucide-react";
import { socials } from "../data/site";
import type { SocialKind } from "../types";

const icons: Record<SocialKind, typeof Github> = { github: Github, linkedin: Linkedin, email: Mail };

/** Renders only the links that have been configured. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {socials
        .filter((s) => s.href)
        .map(({ kind, label, href }) => {
          const Icon = icons[kind];
          return (
            <li key={kind}>
              <a
                href={href}
                aria-label={label}
                title={label}
                {...(kind !== "email" ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-raised hover:text-ink"
              >
                <Icon size={18} strokeWidth={1.75} />
              </a>
            </li>
          );
        })}
    </ul>
  );
}
