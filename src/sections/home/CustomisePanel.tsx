import { ArrowDown, ArrowUp, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { Sheet } from '@/components/Sheet';
import { Toggle } from '@/components/ui';
import { QUOTE_CATEGORIES } from '@/lib/catalog';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { UserPreferences } from '@/lib/supabase';

const WIDGET_LABELS: Record<string, string> = {
  inspiration: 'Daily Inspiration',
  fact: 'Fact of the Day',
  goals: 'Daily Goals',
  conversations: 'Recent Conversations',
  connectionActivity: 'Connection Activity',
  activity: 'Recent Activity',
  quickActions: 'Quick Actions',
  weather: 'Weather (optional)',
  dailyQuestion: 'Daily Question (optional)',
  music: 'Music Recommendation (optional)',
  savedQuotesShortcut: 'Saved Quotes Shortcut (optional)',
};

export function CustomisePanel({
  open,
  onClose,
  savedQuotesOpen,
}: {
  open: boolean;
  onClose: () => void;
  savedQuotesOpen: () => void;
}) {
  const { prefs, setPrefs, resetPrefs } = useWorkspace();

  const update = (patch: Partial<UserPreferences>) => setPrefs({ ...prefs, ...patch });

  const setEnabled = (id: string, enabled: boolean) =>
    update({ enabled_widgets: { ...prefs.enabled_widgets, [id]: enabled } });

  const move = (index: number, dir: -1 | 1) => {
    const order = [...prefs.widget_order];
    const target = index + dir;
    if (target < 0 || target >= order.length) return;
    [order[index], order[target]] = [order[target], order[index]];
    update({ widget_order: order });
  };

  const toggleCategory = (cat: string) => {
    const current = prefs.quote_categories;
    const next = current.includes(cat) ? current.filter((c) => c !== cat) : [...current, cat];
    update({ quote_categories: next });
  };

  return (
    <Sheet open={open} onClose={onClose} title="Customise Home" widthClass="max-w-md">
      <div className="space-y-6">
        <section aria-label="Widgets">
          <h3 className="text-xs font-semibold text-ink-500 uppercase tracking-wide mb-2">Widgets</h3>
          <ul className="space-y-1">
            {prefs.widget_order.map((id, i) => (
              <li key={id} className="flex items-center gap-2 rounded-lg border divider px-3 py-2">
                <Toggle checked={!!prefs.enabled_widgets[id]} onChange={(v) => setEnabled(id, v)} label={`Show ${WIDGET_LABELS[id]}`} />
                <span className="flex-1 text-sm">{WIDGET_LABELS[id]}</span>
                <button className="btn-ghost !p-1" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move ${WIDGET_LABELS[id]} up`}>
                  <ArrowUp size={14} />
                </button>
                <button className="btn-ghost !p-1" onClick={() => move(i, 1)} disabled={i === prefs.widget_order.length - 1} aria-label={`Move ${WIDGET_LABELS[id]} down`}>
                  <ArrowDown size={14} />
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Quote categories">
          <h3 className="text-xs font-semibold text-ink-500 uppercase tracking-wide mb-2">Quote categories</h3>
          <div className="flex flex-wrap gap-2">
            {QUOTE_CATEGORIES.map((cat) => {
              const on = prefs.quote_categories.length === 0 || prefs.quote_categories.includes(cat);
              const selected = prefs.quote_categories.includes(cat);
              return (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  aria-pressed={selected}
                  className={`chip border px-3 py-1.5 text-xs transition-colors ${
                    selected
                      ? 'border-accent-500 bg-accent-500/10 text-accent-600 dark:text-accent-400'
                      : on
                        ? 'border-ink-200 dark:border-ink-700 text-ink-400'
                        : 'border-ink-200 dark:border-ink-700 text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-ink-500 mt-2">Select none to include every category.</p>
        </section>

        <section aria-label="Display density">
          <h3 className="text-xs font-semibold text-ink-500 uppercase tracking-wide mb-2">Display</h3>
          <div className="flex gap-2">
            {(['comfortable', 'compact'] as const).map((d) => (
              <button
                key={d}
                onClick={() => update({ display_density: d })}
                aria-pressed={prefs.display_density === d}
                className={`flex-1 rounded-lg border py-2 text-sm capitalize transition-colors ${
                  prefs.display_density === d
                    ? 'border-accent-500 bg-accent-500/10 text-accent-600 dark:text-accent-400'
                    : 'divider hover:bg-ink-100 dark:hover:bg-ink-800'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </section>

        <div className="flex items-center justify-between gap-2 pt-2 border-t divider">
          <button
            onClick={() => { resetPrefs(); onClose(); }}
            className="btn-secondary text-xs gap-1.5"
          >
            <RotateCcw size={13} /> Reset to default
          </button>
          <button onClick={onClose} className="btn-primary text-xs">
            Done
          </button>
        </div>
      </div>
    </Sheet>
  );
}

export function CustomiseButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="btn-secondary text-xs gap-1.5">
      <SlidersHorizontal size={13} /> Customise
    </button>
  );
}

export function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="btn-ghost !p-2" aria-label="Close">
      <X size={16} />
    </button>
  );
}
