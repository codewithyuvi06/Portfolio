export interface NavItem {
  id: string;
  label: string;
}

export type SocialKind = "github" | "linkedin" | "email";

export interface SocialLink {
  kind: SocialKind;
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  initials: string;
  title: string;
  intro: string;
  location: string;
  /** Leave empty until you have a link; empty values are hidden or disabled in the UI. */
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  availability: { open: boolean; label: string };
}

export interface SkillGroup {
  title: string;
  note: string;
  items: string[];
}

export type PreviewKind = "gptpress" | "devflow" | "inkdown";

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  stack: string[];
  features: string[];
  preview: PreviewKind;
  repoUrl?: string;
  demoUrl?: string;
}

export interface JourneyStep {
  title: string;
  description: string;
  period?: string;
}

export interface ExploringItem {
  title: string;
  description: string;
  icon: "dsa" | "system" | "engineering" | "react" | "ai" | "llm";
}

export interface Education {
  institution: string;
  degree: string;
  period?: string;
  details: string[];
}
