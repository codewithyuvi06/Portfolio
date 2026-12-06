import type { ReactNode } from "react";

interface ButtonLinkProps {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  download?: boolean;
  external?: boolean;
  /** Shown as a tooltip when href is missing and the button is disabled. */
  missingHint?: string;
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-medium transition-colors duration-200";
const variants = {
  primary: "bg-ink text-bg hover:bg-ink/85",
  ghost: "border border-line text-ink hover:border-muted/60 hover:bg-raised",
};

export function ButtonLink({ href, children, variant = "primary", download, external, missingHint, className = "" }: ButtonLinkProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (!href) {
    return (
      <span aria-disabled="true" title={missingHint} className={`${cls} cursor-not-allowed opacity-40 hover:bg-transparent`}>
        {children}
      </span>
    );
  }
  return (
    <a href={href} className={cls} download={download || undefined} {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}>
      {children}
    </a>
  );
}
