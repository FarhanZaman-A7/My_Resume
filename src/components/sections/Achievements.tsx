import { achievements } from '@/data/achievements';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function Achievements() {
  return (
    <Section id="achievements">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
              Milestones &amp; recognition
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--fg-secondary)]">
              Hackathon outcomes, team participation, and ongoing algorithmic
              practice.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {achievements.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.04}>
                <div className="py-6 first:pt-6 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs ${
                        item.type === 'Award'
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--fg-muted)]'
                      }`}
                    >
                      {item.type}
                    </span>
                    {item.date && (
                      <span className="font-mono text-xs tabular-nums text-[var(--fg-muted)]">
                        {item.date}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-medium text-[var(--fg)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {item.description}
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
