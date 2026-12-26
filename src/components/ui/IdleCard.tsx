import { ArrowUpRight, type LucideIcon } from 'lucide-react';

interface IdleCardProps {
  icon: LucideIcon;
  label: string;
  title: string;
  caption: string;
  href: string;
}

/** Activity card without artwork: nothing is playing, or the data is unavailable. */
export function IdleCard({ icon: Icon, label, title, caption, href }: IdleCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="idle-card group flex w-full items-center gap-4 rounded-2xl p-3 sm:p-3.5 border border-border hover:border-border-strong shadow-sm hover:shadow-md transition-[border-color,box-shadow] duration-300 select-none"
    >
      <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 rounded-lg bg-surface-subtle border border-border flex items-center justify-center">
        <Icon
          className="h-8 w-8 text-fg-subtle group-hover:text-fg-muted transition-colors duration-300"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      <div className="min-w-0 flex-1 flex flex-col justify-between self-stretch py-0.5 gap-2.5">
        <div className="space-y-0.5 min-w-0">
          <p className="text-sm truncate text-fg-muted">{label}</p>
          <h3 className="text-base sm:text-lg font-semibold truncate leading-snug text-fg">
            {title}
          </h3>
        </div>
        <div className="flex items-center justify-between gap-2 text-fg-muted">
          <p className="font-mono text-[11px] truncate">{caption}</p>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
            aria-hidden="true"
          />
        </div>
      </div>
    </a>
  );
}
