import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { publishedProjects } from '@/data/projects';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeapDiagram } from '@/components/projects/HeapDiagram';

export function generateStaticParams() {
  return publishedProjects.map((project) => ({
    slug: project.slug,
  }));
}

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = publishedProjects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = publishedProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 py-16 md:py-24">
        <article className="mx-auto w-full max-w-4xl px-6 md:px-10">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to selected work</span>
          </Link>

          <header className="mt-8 border-b border-[var(--border)] pb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--accent)]">
              <span>{project.category}</span>
              {project.teamContext && (
                <>
                  <span className="text-[var(--fg-muted)]">·</span>
                  <span className="text-[var(--fg-secondary)]">
                    {project.teamContext}
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--fg)] sm:text-4xl md:text-5xl">
              {project.title}
            </h1>

            <p className="mt-2 text-lg text-[var(--fg-muted)]">
              {project.subtitle}
            </p>

            <p className="mt-6 max-w-[68ch] text-base leading-relaxed text-[var(--fg-secondary)] md:text-lg">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--fg-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.liveUrl || project.repoUrl) && (
              <div className="mt-7 flex flex-wrap items-center gap-4">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm bg-[var(--fg)] px-4 py-2 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)]"
                  >
                    <span>Visit live project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>View repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </header>

          {project.diagram === 'memory-allocator' && <HeapDiagram />}

          <div className="mt-10 space-y-10">
            {project.contributions.length > 0 && (
              <section>
                <h2 className="text-xl font-semibold tracking-[-0.015em] text-[var(--fg)]">
                  Verified scope &amp; contributions
                </h2>
                <ul className="mt-4 space-y-2.5 text-base text-[var(--fg-secondary)]">
                  {project.contributions.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.caseStudy?.map((section) => (
              <section
                key={section.title}
                className="border-t border-[var(--border)] pt-8"
              >
                <h2 className="text-xl font-semibold tracking-[-0.015em] text-[var(--fg)]">
                  {section.title}
                </h2>
                <div className="mt-4 max-w-[68ch] space-y-4 text-base leading-relaxed text-[var(--fg-secondary)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-4 max-w-[68ch] space-y-2.5 text-base text-[var(--fg-secondary)]">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[var(--fg-muted)]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.note && (
                  <p className="mt-5 rounded-sm border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg-muted)]">
                    {section.note}
                  </p>
                )}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
