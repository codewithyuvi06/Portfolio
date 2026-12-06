import { motion } from "framer-motion";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { ButtonLink } from "../components/ButtonLink";
import { HeroVisual } from "../components/HeroVisual";
import { SocialLinks } from "../components/SocialLinks";
import { profile } from "../data/site";

const rise = (i: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative z-10 flex min-h-screen items-center pb-16 pt-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.p {...rise(0)} className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-3.5 py-1.5 text-sm text-muted">
            <span className={`pulse-dot h-2 w-2 rounded-full ${profile.availability.open ? "bg-emerald-400" : "bg-amber-400"}`} />
            {profile.availability.label}
          </motion.p>

          <motion.h1 {...rise(1)} id="hero-title" className="mt-8 font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I’m {profile.name}.
          </motion.h1>
          <motion.p {...rise(2)} className="mt-4 font-display text-2xl font-medium tracking-tight text-muted sm:text-3xl">
            {profile.title}.
          </motion.p>
          <motion.p {...rise(3)} className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <motion.div {...rise(4)} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects">
              View projects <ArrowDown size={16} />
            </ButtonLink>
            <ButtonLink href={profile.resumeUrl} variant="ghost" download missingHint="Add your resume in src/data/site.ts">
              <Download size={16} /> Download resume
            </ButtonLink>
            <SocialLinks className="ml-1" />
          </motion.div>

          <motion.p {...rise(5)} className="mt-10 flex items-center gap-2 text-sm text-muted">
            <MapPin size={15} /> {profile.location}
          </motion.p>
        </div>

        <div className="hidden lg:block">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
