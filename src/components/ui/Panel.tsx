import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

const TOP_TICKS = [
  'top-2.5 left-2.5 border-t border-l',
  'top-2.5 right-2.5 border-t border-r',
];
const BOTTOM_TICKS = [
  'bottom-2.5 left-2.5 border-b border-l',
  'bottom-2.5 right-2.5 border-b border-r',
];

export function CornerTicks({ topOnly = false }: { topOnly?: boolean }) {
  return (topOnly ? TOP_TICKS : [...TOP_TICKS, ...BOTTOM_TICKS]).map((position) => (
    <span
      key={position}
      className={cn('pointer-events-none absolute h-2 w-2 border-border-strong/80', position)}
      aria-hidden="true"
    />
  ));
}

interface PanelProps {
  id: string;
  title: string;
  as?: 'h1' | 'h2';
  meta?: ReactNode;
  children: ReactNode;
}

/** Status-bar card shared by the inner pages; children are rows split by hairlines. */
export function Panel({ id, title, as: Heading = 'h2', meta, children }: PanelProps) {
  return (
    <section
      aria-labelledby={id}
      className="relative rounded-2xl bg-surface border border-border shadow-sm overflow-hidden"
    >
      <div className="flex min-h-11 items-center justify-between gap-3 px-5 py-2.5 border-b border-border bg-surface-subtle/50">
        <div className="flex items-center gap-2.5 min-w-0 font-mono">
          <span className="text-[10px] text-fg-subtle/70 select-none" aria-hidden="true">
            +
          </span>
          <Heading id={id} className="text-xs font-medium text-fg truncate">
            {title}
          </Heading>
        </div>
        {meta && <div className="shrink-0 font-mono text-[11px] text-fg-muted">{meta}</div>}
      </div>
      <div className="divide-y divide-border">{children}</div>
      <CornerTicks topOnly />
    </section>
  );
}
