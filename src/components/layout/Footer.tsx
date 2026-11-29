import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-[var(--fg-muted)] sm:flex-row sm:items-center md:px-10">
        <p className="tabular-nums">
          © 2026 {profile.name}. Built with Next.js and TypeScript.
        </p>

        <Link
          href="/#home"
          className="inline-flex items-center gap-1.5 text-[var(--fg-secondary)] transition-colors hover:text-[var(--fg)]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
