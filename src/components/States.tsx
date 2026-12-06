import { Loader2 } from 'lucide-react';

export function Spinner({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-ink-500" role="status" aria-live="polite">
      <Loader2 size={22} className="animate-spin" />
      <p className="text-sm">{label}…</p>
    </div>
  );
}

export function InlineSpinner({ label = 'Loading' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2 py-6 text-ink-500 text-sm" role="status">
      <Loader2 size={16} className="animate-spin" />
      <span>{label}…</span>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-center px-4">
      <p className="text-sm text-danger-500">{message}</p>
      {onRetry && (
        <button className="btn-secondary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ icon, title, body }: { icon?: React.ReactNode; title: string; body?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-10 text-center px-4">
      {icon && <div className="text-ink-400">{icon}</div>}
      <p className="text-sm font-medium">{title}</p>
      {body && <p className="text-xs text-ink-500 max-w-xs">{body}</p>}
    </div>
  );
}
