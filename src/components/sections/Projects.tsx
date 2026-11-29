import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { publishedProjects } from '@/data/projects';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function Projects() {
  return (
    <Section id="projects">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
              Selected work
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--fg-secondary)]">
              A selection of projects that reflect my interests in software
              engineering, systems, and practical problem-solving.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
            {publishedProjects.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.04}>
                <article className="py-8 first:pt-7 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {project.category}
                    </span>
                    {project.teamContext && (
                      <span className="text-xs text-[var(--fg-muted)]">
                        {project.teamContext}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.015em] text-[var(--fg)] md:text-2xl">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors hover:text-[var(--accent)]"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-1 text-sm text-[var(--fg-muted)]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 max-w-[68ch] text-base leading-relaxed text-[var(--fg-secondary)]">
                    {project.summary}
                  </p>

                  {project.contributions.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm text-[var(--fg-secondary)]">
                      {project.contributions.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--fg-muted)]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--fg-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--fg)] underline decoration-[var(--border-strong)] transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
                      >
                        <span>Live site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1 text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
                      >
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
