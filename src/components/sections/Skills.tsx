import { skillGroups } from "@/data/resume";
import { Section } from "@/components/ui/Section";
import { RevealItem } from "@/components/ui/Reveal";
import { skillIcons } from "@/components/ui/icons";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="A full-stack mobile toolkit."
      description="Flutter-first, iOS-native where it matters — with the release, security, testing and backend skills to take apps from idea to production."
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = skillIcons[group.icon];
          return (
            <RevealItem
              key={group.title}
              delay={0.04 * (i % 3)}
              className="card group relative overflow-hidden p-6 transition-colors hover:border-accent/40"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 glow"
              />
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-base font-semibold text-fg">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 text-[0.8rem] text-muted transition-colors group-hover:text-fg"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </RevealItem>
          );
        })}
      </ul>
    </Section>
  );
}
