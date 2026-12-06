# Yubaraj Chanda — Portfolio

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

Requires Node 18+.

## Fill in your details (one file)

Everything personal lives in **`src/data/site.ts`**:

| Field | What happens while empty |
| --- | --- |
| `profile.email` | "Email me" and the footer/social email icon are disabled or hidden; the contact form explains that no address is set |
| `profile.linkedin` | LinkedIn icon is hidden |
| `profile.resumeUrl` | Resume buttons render disabled. Put `resume.pdf` in `public/` and set `"/resume.pdf"` |
| `projects[].repoUrl` / `demoUrl` | The matching button is hidden (no fake links) |
| `education.period`, `journey[].period` | Dates are simply not shown |

Add a project by appending an object to `projects`. Set `preview` to `"nexus"`, `"devflow"` or `"vitalguard"`, or add a new preview in `src/components/ProjectPreview.tsx`.

The project descriptions and feature bullets are short drafts inferred from the project names and stacks. Edit them so they match what you actually built.

## Contact form

No backend is configured, so the form does not claim to send anything. After validation it opens a prefilled draft in the visitor's email app (`mailto:`). To send directly, connect a service such as Formspree or EmailJS inside `ContactForm.tsx`.

## Structure

```
src/
  components/   Navbar, Footer, Logo, ThemeToggle, Reveal, ButtonLink, SocialLinks,
                SectionHeading, HeroVisual, ProjectCard, ProjectPreview, ContactForm
  sections/     Hero, About, Skills, Projects, Experience, Exploring, Contact
  data/         site.ts  (all editable content)
  hooks/        useTheme, useActiveSection
  layouts/      MainLayout
  styles/       index.css (design tokens, base styles)
  types/        shared interfaces
```

## Design system

- Colours are CSS variables in `styles/index.css` (dark default, light via the toggle). One accent, periwinkle.
- Type: Bricolage Grotesque (display), Geist (text), Geist Mono (code labels), self-hosted via Fontsource.
- Motion: one orchestrated hero entrance, gentle scroll reveals, hover states. Respects `prefers-reduced-motion`.

## Features

Sticky blurred nav with active-section underline, mobile menu (Esc to close), skip link, dark/light toggle (persisted), smooth scrolling, semantic landmarks, keyboard focus rings, SEO and Open Graph meta, YC favicon, validated contact form, dynamic footer year.

Routing is not used (single page), so there is no 404 route.
