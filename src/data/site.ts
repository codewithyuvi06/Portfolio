import type { Education, ExploringItem, JourneyStep, NavItem, Profile, Project, SkillGroup, SocialLink } from "../types";

/* ───────────────────────── Edit your details here ───────────────────────── */

export const profile: Profile = {
  name: "Yubaraj Chanda",
  initials: "YC",
  title: "Aspiring AI & Full Stack Developer",
  intro: "I build thoughtful digital experiences, scalable applications, and intelligent solutions through code.",
  location: "West Bengal, India",
  email: "yubarajoffc@gmail.com",
  github: "https://github.com/codewithyuvi06",
  linkedin: "https://www.linkedin.com/in/yubaraj-chanda-02571837b/",
  resumeUrl: "", // put resume.pdf in /public and set "/resume.pdf"
  availability: { open: true, label: "Open to internships and collaborations" },
};

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const socials: SocialLink[] = [
  { kind: "github", label: "GitHub", href: profile.github },
  { kind: "linkedin", label: "LinkedIn", href: profile.linkedin },
  { kind: "email", label: "Email", href: profile.email ? `mailto:${profile.email}` : "" },
];

export const skillGroups: SkillGroup[] = [
  { title: "Languages", note: "Where I think in code", items: ["Java", "Python", "C", "C++"] },
  { title: "Frontend", note: "Interfaces and interaction", items: ["HTML", "CSS", "JavaScript", "React", "TypeScript"] },
  { title: "Backend", note: "Services and APIs", items: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Database", note: "Storing and querying data", items: ["MongoDB", "SQL"] },
  { title: "AI / ML", note: "Learning and applying", items: ["Python-based machine learning", "AI application development"] },
  { title: "Tools", note: "Daily workflow", items: ["Git", "GitHub", "VS Code"] },
];

/** Add repoUrl / demoUrl only when they exist. Cards hide missing links automatically. */
export const projects: Project[] = [
  {
  id: "gptpress",
  name: "GPTpress",
  category: "AI-Powered Document Generation",
  description:
    "An AI-powered platform that transforms lengthy ChatGPT conversations into beautifully structured, readable PDF documents through intelligent conversation parsing and browser-based PDF generation.",
  stack: [
    "Next.js 15",
    "React 18",
    "TypeScript",
    "Tailwind CSS",
    "Playwright",
    "Puppeteer",
    "Chromium",
    "Vercel",
  ],
  features: [
    "ChatGPT Shared Link Import",
    "Conversation Extraction & Parsing",
    "Structured Document Generation",
    "High-Quality PDF Export",
    "Multilingual Font Support",
  ],
  demoUrl: "https://gptpress.vercel.app/",
  preview: "gptpress",
},
  {
    id: "devflow",
    name: "DEVFLOW",
    category: "Developer collaboration & project management",
    description: "A platform for teams to organise projects, track work, and collaborate around code.",
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    features: ["Project and task boards", "Team collaboration workflows", "REST API backend"],
    preview: "devflow",
    demoUrl: "https://devflow-kc5y.vercel.app/",
  },
  {
    id: "inkdown",
    name: "INKDOWN",
    category: "Markdown - Based Blogging CMS",
    description: "A full-stack Markdown-based blogging platform that enables users to create, edit, organize, and publish content through a seamless writing and content management experience.",
    stack: ["React", "TypeScript", "Tailwind CSS", "MongoDB", "Node.js", "Express"],
    features: ["Markdown Editor", "Live Preview", "Content Management", "Blog Publishing"],
    preview: "inkdown",
  },
];

export const journey: JourneyStep[] = [
  { title: "Computer Science undergraduate", description: "Started the B.Tech programme at Narula Institute of Technology." },
  { title: "Programming foundations", description: "Built core fluency in C, C++, Java and Python." },
  { title: "Full-stack development", description: "Moved to React, TypeScript, Node.js, Express and MongoDB to ship complete applications." },
  { title: "Software engineering and DSA", description: "Working on data structures, algorithms and cleaner engineering practice." },
  { title: "Exploring AI and machine learning", description: "Applying Python-based ML to real application ideas such as VitalGuard." },
];

export const education: Education = {
  institution: "Narula Institute of Technology",
  degree: "B.Tech in Computer Science and Engineering",
  period: undefined, // e.g. "2022 – 2026"
  details: ["West Bengal, India"], // add coursework, CGPA, honours, etc.
};

export const exploring: ExploringItem[] = [
  { icon: "dsa", title: "Data Structures & Algorithms", description: "Problem solving and complexity thinking." },
  { icon: "system", title: "System Design", description: "How services, data and load fit together." },
  { icon: "engineering", title: "Software Engineering", description: "Testing, structure and maintainable code." },
  { icon: "react", title: "Advanced React & TypeScript", description: "Typed patterns and performance." },
  { icon: "ai", title: "AI & Machine Learning", description: "Models, evaluation and where they help." },
  { icon: "llm", title: "RAG & LLM applications", description: "Grounding language models in real data." },
];
