import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import { Reveal } from '@/components/ui/Reveal';
import { InteractivePortrait } from '@/components/ui/InteractivePortrait';

export function Hero() {
  const { social, portrait } = profile;

  const socialItems = [
    social.github && { label: 'GitHub', href: social.github, external: true },
    social.linkedin && { label: 'LinkedIn', href: social.linkedin, external: true },
    social.facebook && { label: 'Facebook', href: social.facebook, external: true },
    social.instagram && { label: 'Instagram', href: social.instagram, external: true },
  ].filter(Boolean) as { label: string; href: string; external: boolean }[];

  return (
    <section
      id="home"
      className="scroll-mt-24 pb-16 pt-10 md:pb-28 md:pt-24"
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-6 md:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              {profile.status && (
                <div className="mb-6 inline-flex items-center gap-2.5 text-sm text-[var(--fg-secondary)] md:mb-8">
                  <span
                    className="h-2 w-2 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{profile.status}</span>
                </div>
              )}

              <h1 className="text-[2.15rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--fg)] sm:text-5xl md:text-[3.35rem]">
                {profile.heroHeadline.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h1>

              <p className="mt-5 text-sm font-medium tracking-wide text-[var(--accent)] md:mt-6 md:text-base">
                {profile.roleLine}
              </p>

              <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-[var(--fg-secondary)] md:mt-6 md:text-lg">
                {profile.heroSummary}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <Link
                  href="/#projects"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] sm:w-auto"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/#contact"
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-sm border border-[var(--border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:w-auto"
                >
                  Get in Touch
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-4">
            <Reveal delay={0.08}>
              <InteractivePortrait
                src={portrait.src}
                alt={portrait.alt}
                caption={portrait.caption}
              />
            </Reveal>
          </div>
        </div>

        {(social.email || socialItems.length > 0) && (
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-5 text-sm text-[var(--fg-secondary)] md:mt-14">
              {social.email && (
                <a
                  href={`mailto:${social.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 transition-colors hover:text-[var(--fg)]"
                >
                  <Mail className="h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                  <span>{social.email}</span>
                </a>
              )}
              {socialItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-[var(--fg)]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--fg-muted)]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
