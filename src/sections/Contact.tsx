import { Mail } from "lucide-react";
import { ButtonLink } from "../components/ButtonLink";
import { ContactForm } from "../components/ContactForm";
import { Reveal } from "../components/Reveal";
import { SocialLinks } from "../components/SocialLinks";
import { profile } from "../data/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad relative z-10">
      <div className="container-page grid gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 id="contact-title" className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            Have an interesting idea? Let’s build something meaningful.
          </h2>
          <p className="mt-6 max-w-md text-muted">I’m glad to talk about internships, projects, or anything you’re making.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href={profile.email ? `mailto:${profile.email}` : undefined} missingHint="Add your email in src/data/site.ts">
              <Mail size={16} /> Email me
            </ButtonLink>
            <SocialLinks />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
