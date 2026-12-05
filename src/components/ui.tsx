import { MoreHorizontal, Pin, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

export function useOutsideClick<T extends HTMLElement>(onOutside: () => void) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOutside();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onOutside]);
  return ref;
}

export function Avatar({
  initials,
  color,
  size = 'md',
  online,
}: {
  initials: string;
  color: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  online?: boolean;
}) {
  const sizes = {
    sm: 'h-8 w-8 text-[11px]',
    md: 'h-10 w-10 text-xs',
    lg: 'h-12 w-12 text-sm',
    xl: 'h-20 w-20 text-2xl',
  };
  return (
    <div className="relative shrink-0">
      <div
        className={`${sizes[size]} ${color} rounded-full flex items-center justify-center text-white font-semibold select-none`}
        aria-hidden="true"
      >
        {initials}
      </div>
      {online && (
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-success-500 ring-2 ring-white dark:ring-ink-900" aria-label="Online" />
      )}
    </div>
  );
}

export function Flags({ pinned, muted }: { pinned?: boolean; muted?: boolean }) {
  if (!pinned && !muted) return null;
  return (
    <span className="flex items-center gap-1 text-ink-400">
      {pinned && <Pin size={12} aria-label="Pinned" />}
      {muted && <VolumeX size={12} aria-label="Muted" />}
    </span>
  );
}

export function KebabMenu({ items, label = 'Options' }: { items: { label: string; onClick: () => void; danger?: boolean }[]; label?: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const ref = useOutsideClick<HTMLDivElement>(close);
  return (
    <div className="relative" ref={ref}>
      <button className="btn-ghost !p-2" aria-label={label} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <MoreHorizontal size={18} />
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-44 card shadow-lg py-1 z-20 animate-fade-in" role="menu">
          {items.map((item) => (
            <button
              key={item.label}
              role="menuitem"
              className={`w-full text-left px-3 py-2 text-sm hover:bg-ink-100 dark:hover:bg-ink-800 ${item.danger ? 'text-danger-500' : ''}`}
              onClick={() => { close(); item.onClick(); }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 ${checked ? 'bg-accent-600' : 'bg-ink-300 dark:bg-ink-700'}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`}
      />
    </button>
  );
}
