"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/resume";
import { LinkButton } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { HeroVisual } from "./HeroVisual";

const stats = [
  { value: `${profile.yearsOfExperience} yrs`, label: "Mobile engineering" },
  { value: "40,000+", label: "Users served in current role" },
  { value: "Flutter & iOS", label: "Primary focus" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-heading" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="glow absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-8 lg:pb-28">
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-accent" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.location}
            </span>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1} className="mb-5 flex items-center gap-3">
            <Avatar initials={profile.initials} size="md" />
            <div>
              <p className="font-display text-base font-semibold text-fg">{profile.name}</p>
              <p className="text-sm text-muted">{profile.title}</p>
            </div>
          </motion.div>

          <motion.h1
            id="home-heading"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-fg sm:text-5xl lg:text-[3.6rem]"
          >
            Building Scalable Mobile Experiences with{" "}
            <span className="text-gradient">Flutter &amp; iOS</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-9 flex flex-wrap gap-3"
          >
            <LinkButton href="#projects">
              View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton href={profile.resumePath} download="Arun_Jayakumar_Resume.pdf" variant="secondary">
              <Download className="h-4 w-4" aria-hidden="true" /> Download Resume
            </LinkButton>
            <LinkButton href="#contact" variant="ghost">
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact Me
            </LinkButton>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-lg font-semibold text-fg sm:text-2xl">{s.value}</span>
                  <span className="mt-1 block text-xs leading-snug text-subtle sm:text-sm">{s.label}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="hidden sm:block">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
