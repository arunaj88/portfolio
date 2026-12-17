import { GraduationCap } from "lucide-react";
import { education } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic foundation.">
      <div className="grid gap-4">
        {education.map((ed) => (
          <Reveal key={ed.degree}>
            <article className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <GraduationCap className="h-7 w-7" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold text-fg sm:text-xl">{ed.degree}</h3>
                <p className="mt-1 text-muted">{ed.institution}</p>
                {ed.courses.length > 0 && (
                  <p className="mt-3 text-sm text-subtle">
                    <span className="text-muted">Relevant courses:</span> {ed.courses.join(" · ")}
                  </p>
                )}
              </div>
              <p className="self-start rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-xs text-muted sm:self-center">
                {ed.start} – {ed.end}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
