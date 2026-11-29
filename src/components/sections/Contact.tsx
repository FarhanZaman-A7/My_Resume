'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '@/data/profile';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

export function Contact() {
  const { contact, social } = profile;
  const [copied, setCopied] = useState(false);

  const connectLinks = [
    social.github && { label: 'GitHub', href: social.github },
    social.linkedin && { label: 'LinkedIn', href: social.linkedin },
    social.facebook && { label: 'Facebook', href: social.facebook },
    social.instagram && { label: 'Instagram', href: social.instagram },
  ].filter(Boolean) as { label: string; href: string }[];

  const handleCopyEmail = async () => {
    if (!social.email) return;
    try {
      await navigator.clipboard.writeText(social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable; mailto link remains available.
    }
  };

  return (
    <Section id="contact">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[var(--fg)] md:text-3xl">
              {contact.heading}
            </h2>
          </Reveal>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={0.05}>
            <p className="max-w-[60ch] text-base leading-relaxed text-[var(--fg-secondary)] md:text-lg">
              {contact.summary}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {social.email && (
                <>
                  <a
                    href={`mailto:${social.email}`}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-colors hover:bg-[var(--accent)] sm:w-auto"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email me</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[var(--border-strong)] px-4 py-2.5 text-sm text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:w-auto"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        <span>Copied {social.email}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[var(--fg-muted)]" aria-hidden="true" />
                        <span>Copy {social.email}</span>
                      </>
                    )}
                  </button>
                </>
              )}
            </div>

            {connectLinks.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border)] pt-5 text-sm text-[var(--fg-secondary)]">
                {connectLinks.map((item) => (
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
            )}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
