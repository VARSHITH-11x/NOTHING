import { Hash, Plus, Search, UserRoundPlus } from 'lucide-react';
import { WidgetCard } from '@/components/WidgetCard';

const ACTIONS = [
  { id: 'chat', label: 'New chat', icon: Plus },
  { id: 'connect', label: 'Add connection', icon: UserRoundPlus },
  { id: 'group', label: 'Create group', icon: Plus },
  { id: 'channels', label: 'Discover channels', icon: Hash },
];

export function QuickActions({ onAction }: { onAction: (id: string) => void }) {
  return (
    <WidgetCard title="Quick Actions" compact>
      <div className="grid grid-cols-2 gap-2">
        {ACTIONS.map((a) => (
          <button
            key={a.id}
            onClick={() => onAction(a.id)}
            className="flex flex-col items-center gap-2 rounded-lg border divider py-4 text-sm font-medium hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
          >
            <a.icon size={18} className="text-accent-500" />
            {a.label}
          </button>
        ))}
      </div>
      <button onClick={() => onAction('search')} className="btn-secondary text-xs gap-1.5 self-start">
        <Search size={14} /> Search people by ID
      </button>
    </WidgetCard>
  );
}
