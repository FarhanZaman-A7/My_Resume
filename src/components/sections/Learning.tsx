import { learningTopics } from '@/data/learning';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function Learning() {
  return (
    <Section id="learning">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
              Currently exploring
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--fg-secondary)]">
              Topics I am actively studying and building toward—kept distinct
              from completed experience.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {learningTopics.map((item, index) => (
              <Reveal key={item.topic} delay={index * 0.03}>
                <div className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-baseline sm:gap-6">
                  <div>
                    <h3 className="text-base font-medium text-[var(--fg)]">
                      {item.topic}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--fg-secondary)]">
                      {item.focus}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-xs ${
                      item.status === 'Exploring'
                        ? 'text-[var(--accent)]'
                        : 'text-[var(--fg-muted)]'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
