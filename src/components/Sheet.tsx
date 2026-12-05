import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  side?: 'right' | 'center';
  widthClass?: string;
}

export function Sheet({ open, onClose, title, children, side = 'center', widthClass = 'max-w-md' }: SheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm" onClick={onClose} />
      <div
        className={
          side === 'right'
            ? `absolute right-0 top-0 h-full w-full ${widthClass} max-w-full sm:max-w-sm bg-white dark:bg-ink-900 border-l divider shadow-xl animate-fade-in flex flex-col`
            : `absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] ${widthClass} bg-white dark:bg-ink-900 border divider rounded-xl shadow-xl animate-fade-in flex flex-col max-h-[85vh]`
        }
      >
        <div className="flex items-center justify-between px-4 h-14 border-b divider shrink-0">
          <h2 className="text-sm font-semibold">{title}</h2>
          <button onClick={onClose} className="btn-ghost !p-2" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="overflow-y-auto p-4">{children}</div>
      </div>
    </div>
  );
}
