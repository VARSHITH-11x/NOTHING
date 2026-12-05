import type { ReactNode } from 'react';

export function WidgetCard({
  title,
  action,
  children,
  compact,
  className = '',
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
  compact?: boolean;
  className?: string;
}) {
  return (
    <section
      className={`card ${compact ? 'p-4' : 'p-5'} flex flex-col gap-3 ${className}`}
      aria-label={title}
    >
      {title && (
        <header className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-ink-700 dark:text-ink-200">{title}</h2>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
