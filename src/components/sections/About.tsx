import { profile } from '@/data/profile';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function About() {
  const { education, aboutParagraphs } = profile;

  return (
    <Section id="about">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
              A little about me
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={0.05}>
            <div className="max-w-[68ch] space-y-5 text-base leading-relaxed text-[var(--fg-secondary)]">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-[var(--border)] pt-6">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-base font-medium text-[var(--fg)]">
                    {education.institution}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--fg-secondary)]">
                    {education.degree}
                  </p>
                </div>
                <div className="text-sm text-[var(--fg-muted)] sm:text-right">
                  <p className="font-mono tabular-nums">{education.period}</p>
                  <p>{education.location}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
