"use client";

import { Briefcase, ChevronDown, MapPin } from "lucide-react";
import { useState } from "react";
import { experiences } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { RevealItem } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

const COLLAPSED_COUNT = 5;

export function Experience() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Section
      id="experience"
      eyebrow="Work experience"
      title="Shipping mobile products since 2017."
      description="From native iOS and Android development to leading enterprise Flutter applications in Dubai."
    >
      <ol className="relative ml-3 border-l border-line sm:ml-4">
        {experiences.map((job, idx) => {
          const canCollapse = job.highlights.length > COLLAPSED_COUNT;
          const visible = canCollapse && !expanded ? job.highlights.slice(0, COLLAPSED_COUNT) : job.highlights;
          const listId = `exp-${idx}-highlights`;

          return (
            <RevealItem key={`${job.company}-${job.start}`} className="relative mb-10 pl-8 last:mb-0 sm:pl-12">
              {/* timeline node */}
              <span
                aria-hidden="true"
                className={`absolute -left-[9px] top-6 flex h-[17px] w-[17px] items-center justify-center rounded-full border ${
                  job.current ? "border-accent bg-bg" : "border-line-strong bg-bg"
                }`}
              >
                <span className={`h-[7px] w-[7px] rounded-full ${job.current ? "bg-accent" : "bg-subtle"}`} />
              </span>

              <article className="card p-6 sm:p-8">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-fg sm:text-xl">{job.role}</h3>
                    <p className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase className="h-4 w-4 text-accent" aria-hidden="true" />
                        {job.company}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-subtle" aria-hidden="true" />
                        {job.location}
                      </span>
                    </p>
                  </div>
                  <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
                    {job.current && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
                    <time>{job.start}</time> – <time>{job.end}</time>
                  </p>
                </header>

                {job.summary && <p className="mt-5 leading-relaxed text-fg/90">{job.summary}</p>}

                <ul id={listId} className="mt-5 space-y-2.5">
                  {visible.map((h) => (
                    <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                      {h}
                    </li>
                  ))}
                </ul>

                {canCollapse && (
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-expanded={expanded}
                    aria-controls={listId}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full text-sm font-medium text-accent hover:underline"
                  >
                    {expanded ? "Show less" : `Show all ${job.highlights.length} highlights`}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                )}

                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                  {job.tags.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealItem>
          );
        })}
      </ol>
    </Section>
  );
}
