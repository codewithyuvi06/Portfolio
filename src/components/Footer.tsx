import { navItems, profile } from "../data/site";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line py-12">
      <div className="container-page flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="flex items-start gap-4">
          <Logo />
          <div>
            <p className="font-display text-lg font-semibold">{profile.name}</p>
            <p className="mt-1 max-w-xs text-sm text-muted">Built with care, one commit at a time.</p>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-3 gap-x-8 gap-y-2 text-sm text-muted">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="transition-colors hover:text-ink">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
      <p className="container-page mt-10 text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
