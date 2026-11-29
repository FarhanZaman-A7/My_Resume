'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';

interface InteractivePortraitProps {
  src: string;
  alt: string;
  caption: string;
}

/**
 * Restrained interactive portrait frame.
 * - Desktop: subtle 3D micro-tilt on pointer move + smooth grayscale-to-color transition.
 * - Mobile: tap to toggle focus/color accent state without blocking touch scrolling.
 * - Empty state: renders a clean typographic frame until a real photo is provided.
 */
export function InteractivePortrait({
  src,
  alt,
  caption,
}: InteractivePortraitProps) {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isActive, setIsActive] = useState(false);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return;
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-y * 6).toFixed(2)),
      rotateY: Number((x * 6).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setIsActive(false);
  };

  const transformStyle = shouldReduceMotion
    ? undefined
    : {
      transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
    };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsActive(true)}
      onPointerLeave={handlePointerLeave}
      onClick={() => setIsActive((prev) => !prev)}
      role="button"
      tabIndex={0}
      aria-label={src ? `${alt} — interactive portrait` : 'Portrait placeholder'}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          setIsActive((prev) => !prev);
        }
      }}
      className="group relative mx-auto w-full max-w-[280px] cursor-pointer select-none sm:max-w-[320px] lg:mx-0 lg:ml-auto"
    >
      <div
        style={transformStyle}
        className={`relative aspect-[4/5] overflow-hidden rounded-sm border bg-[var(--surface)] transition-[transform,border-color] duration-300 ease-out ${isActive
            ? 'border-[var(--accent)]'
            : 'border-[var(--border-strong)]'
          }`}
      >
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(max-width: 640px) 280px, 320px"
            className={`object-cover object-top transition-[filter,transform] duration-500 ease-out ${isActive
                ? 'scale-[1.02] grayscale-0'
                : 'grayscale-[35%] group-hover:scale-[1.02] group-hover:grayscale-0'
              }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-5">
            <div className="flex items-center justify-between font-mono text-[11px] text-[var(--fg-muted)]">
              <span>PORTRAIT</span>
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]/70" />
            </div>

            <div className="my-auto text-center">
              <p className="font-mono text-xs tracking-widest text-[var(--fg-secondary)]">
                PHOTO READY
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--fg-muted)]">
                Add your photo to{' '}
                <code className="font-mono text-[var(--fg-secondary)]">
                  public/images/profile/
                </code>
              </p>
            </div>

            <div className="border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--fg-muted)]">
              {caption}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
