"use client";

import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { projects, type Project } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { RevealItem } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { ProjectMockup, accentColors } from "@/components/projects/ProjectMockup";
import { ProjectModal } from "@/components/projects/ProjectModal";

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const close = useCallback(() => {
    setSelected(null);
    // Return focus to the "View details" button that opened the dialog.
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title="Selected mobile products."
      description="A selection of apps I have worked on. Mockups are conceptual illustrations, not actual screenshots."
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => {
          const { a } = accentColors[project.accent];
          return (
            <RevealItem key={project.slug} delay={0.05 * (i % 2)} className="h-full">
              <article className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-accent/40">
                <div
                  className="relative flex h-[300px] items-end justify-center overflow-hidden border-b border-line pt-8"
                  style={{
                    background: `radial-gradient(circle at 50% 100%, color-mix(in srgb, ${a} 22%, transparent), transparent 65%)`,
                  }}
                >
                  <div className="bg-grid absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
                  <span className="absolute left-4 top-4 rounded-full border border-line bg-bg/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-subtle backdrop-blur">
                    Illustrative mockup
                  </span>
                  <div className="translate-y-16 transition-transform duration-500 ease-out group-hover:translate-y-12 motion-reduce:transition-none">
                    <ProjectMockup project={project} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{project.subtitle}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-fg">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

                  <ul className="mt-5 space-y-1.5" aria-label={`${project.title} main features`}>
                    {project.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-muted">
                        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                    {project.tech.length > 0 ? (
                      <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                        {project.tech.map((t) => (
                          <li key={t}>
                            <Tag>{t}</Tag>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span />
                    )}
                    <div className="flex flex-wrap items-center gap-2">
                    {project.links?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
                      >
                        {link.label}
                        <span className="sr-only"> listing for {project.title} (opens in a new tab)</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={(e) => {
                        triggerRef.current = e.currentTarget;
                        setSelected(project);
                      }}
                      aria-haspopup="dialog"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      View details
                      <span className="sr-only"> for {project.title}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    </div>
                  </div>
                </div>
              </article>
            </RevealItem>
          );
        })}
      </ul>

      <ProjectModal project={selected} onClose={close} />
    </Section>
  );
}
