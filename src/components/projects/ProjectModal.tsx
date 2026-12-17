"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/resume";
import { Tag } from "@/components/ui/Tag";
import { ProjectMockup, accentColors } from "./ProjectMockup";

type Props = { project: Project | null; onClose: () => void };

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/** Accessible modal: focus is moved in and trapped; Escape and backdrop close it. The caller restores focus. */
export function ProjectModal({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const nodes = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
        if (nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-overview"
            initial={{ opacity: 0, y: 32, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-line bg-bg-elevated shadow-2xl sm:rounded-3xl"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-fg"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[auto_1fr]">
              <div
                className="relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-line px-8 py-8"
                style={{
                  background: `radial-gradient(circle at 50% 30%, color-mix(in srgb, ${accentColors[project.accent].a} 16%, transparent), transparent 70%)`,
                }}
              >
                <ProjectMockup project={project} size="lg" />
                <span className="text-[11px] text-subtle">Illustrative concept — not an actual screenshot</span>
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{project.subtitle}</p>
                <h3 id="project-modal-title" className="mt-2 pr-10 font-display text-2xl font-semibold text-fg sm:text-3xl">
                  {project.title}
                </h3>
                <p id="project-modal-overview" className="mt-4 leading-relaxed text-muted">
                  {project.overview}
                </p>

                <h4 className="mt-8 text-sm font-semibold uppercase tracking-wider text-fg">Key features</h4>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                {project.links && project.links.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
                      >
                        View on {link.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}

                {project.tech.length > 0 && (
                  <>
                    <h4 className="mt-8 text-sm font-semibold uppercase tracking-wider text-fg">Built with</h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <li key={t}>
                          <Tag accent>{t}</Tag>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
