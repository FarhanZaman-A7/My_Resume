import { skillGroups } from '@/data/skills';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function Skills() {
  return (
    <Section id="skills">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
              Tools &amp; technologies
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--fg-secondary)]">
              Languages, frameworks, and foundational topics I work with across
              systems, backend, and web projects.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {skillGroups.map((group, index) => (
              <Reveal key={group.category} delay={index * 0.03}>
                <div className="grid gap-3 py-5 sm:grid-cols-12 sm:gap-6">
                  <h3 className="text-sm font-medium text-[var(--fg)] sm:col-span-4">
                    {group.category}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--fg-secondary)] sm:col-span-8">
                    {group.items.join(' · ')}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
