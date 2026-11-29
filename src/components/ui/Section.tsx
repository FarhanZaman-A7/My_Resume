import { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}

/**
 * Editorial section wrapper with consistent vertical rhythm and anchor scroll margin.
 */
export function Section({
  id,
  children,
  className = '',
  bordered = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-14 md:scroll-mt-24 md:py-24 ${
        bordered ? 'border-t border-[var(--border)]' : ''
      } ${className}`}
    >
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-6 md:px-10">{children}</div>
    </section>
  );
}
