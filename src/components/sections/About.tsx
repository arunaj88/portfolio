import { Users } from "lucide-react";
import { aboutParagraphs, focusAreas, profile } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { focusIcons } from "@/components/ui/icons";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About me"
      title="Senior mobile engineer, from architecture to App Store."
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <Reveal className="space-y-5">
          {aboutParagraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-base leading-relaxed text-muted sm:text-[1.05rem]">
              {p}
            </p>
          ))}

          <div className="card mt-8 flex items-center gap-4 p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <Users className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-2xl font-semibold text-fg">40,000+ users</p>
              <p className="text-sm text-muted">
                served by the enterprise Flutter applications I lead at Dio Software Solutions (current role).
              </p>
            </div>
          </div>

          <p className="text-sm text-subtle">
            Languages: {profile.languages.join(", ")}
          </p>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((area, i) => {
            const Icon = focusIcons[area.icon];
            return (
              <RevealItem
                key={area.title}
                delay={0.04 * i}
                className="card group h-full p-5 transition-colors hover:border-accent/40"
              >
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent transition-colors group-hover:border-accent/40">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-fg">{area.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{area.description}</p>
              </RevealItem>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
