/**
 * Conceptual diagram illustrating heap block splitting and coalescing.
 * Labels remain general to avoid assuming unverified allocator internals.
 */
export function HeapDiagram() {
  return (
    <figure className="my-10 rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6">
      <figcaption className="mb-5 font-mono text-xs text-[var(--fg-secondary)]">
        Conceptual Heap Layout — Splitting &amp; Coalescing
      </figcaption>

      <div className="space-y-6 font-mono text-[10px] sm:text-xs">
        <div>
          <p className="mb-2 text-[var(--fg-muted)]">
            1. Initial contiguous heap with a free region
          </p>
          <div className="grid grid-cols-12 gap-1">
            <div className="col-span-3 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-2 text-center text-[var(--fg)]">
              Allocated
            </div>
            <div className="col-span-7 rounded-sm border border-dashed border-[var(--accent)]/60 bg-[var(--accent-muted)] px-2.5 py-2 text-center text-[var(--accent)]">
              Free Block (large)
            </div>
            <div className="col-span-2 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-2 text-center text-[var(--fg)]">
              Allocated
            </div>
          </div>
        </div>

        <div>
          <p className="mb-2 text-[var(--fg-muted)]">
            2. Splitting on allocation request — excess space stays free
          </p>
          <div className="grid grid-cols-12 gap-1">
            <div className="col-span-3 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-2 text-center text-[var(--fg)]">
              Allocated
            </div>
            <div className="col-span-4 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-2 text-center text-[var(--fg)]">
              New Alloc
            </div>
            <div className="col-span-3 rounded-sm border border-dashed border-[var(--accent)]/60 bg-[var(--accent-muted)] px-2.5 py-2 text-center text-[var(--accent)]">
              Remainder Free
            </div>
            <div className="col-span-2 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-2 text-center text-[var(--fg)]">
              Allocated
            </div>
          </div>
        </div>

        <div>
          <p className="mb-2 text-[var(--fg-muted)]">
            3. Coalescing when adjacent blocks are freed — reduces fragmentation
          </p>
          <div className="grid grid-cols-12 gap-1">
            <div className="col-span-3 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-2 text-center text-[var(--fg)]">
              Allocated
            </div>
            <div className="col-span-7 rounded-sm border border-[var(--accent)] bg-[var(--accent-muted)] px-2.5 py-2 text-center text-[var(--accent)]">
              Coalesced Free Block
            </div>
            <div className="col-span-2 rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-2 text-center text-[var(--fg)]">
              Allocated
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}
