import { profile } from "../data/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-surface font-display text-[15px] font-bold tracking-tight ${className}`}
    >
      {profile.initials}
      <span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-accent" />
    </span>
  );
}
