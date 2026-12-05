import { ArrowRight, UserPlus, Users } from 'lucide-react';
import { connectionRequests } from '@/lib/mockData';
import { Avatar } from '@/components/ui';
import { WidgetCard } from '@/components/WidgetCard';

export function ConnectionActivity({ onNavigate }: { onNavigate: (s: 'requests') => void }) {
  const incoming = connectionRequests.filter((r) => r.direction === 'incoming');
  const accepted = [
    { contact: incoming[0]?.contact, at: 'Accepted yesterday' },
  ].filter((x) => x.contact);

  return (
    <WidgetCard
      title="Connection Activity"
      action={
        <button onClick={() => onNavigate('requests')} className="text-xs text-accent-600 dark:text-accent-400 hover:underline flex items-center gap-1">
          Requests <ArrowRight size={12} />
        </button>
      }
      compact
    >
      <div className="flex items-center gap-2 text-xs text-ink-500">
        <span className="chip bg-accent-500/10 text-accent-600 dark:text-accent-400">{incoming.length} new</span>
        <span>{accepted.length} accepted this week</span>
      </div>
      <ul className="divide-y divider -mx-5 px-5">
        {incoming.map((r) => (
          <li key={r.id} className="flex items-center gap-3 py-3">
            <Avatar initials={r.contact.initials} color={r.contact.avatarColor} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate">{r.contact.name}</p>
              <p className="text-xs text-ink-500 truncate">Wants to connect · {r.receivedAt}</p>
            </div>
            <button onClick={() => onNavigate('requests')} className="btn-secondary !py-1.5 !px-2.5 text-xs shrink-0">
              Review
            </button>
          </li>
        ))}
        {accepted.map((a, i) => (
          <li key={i} className="flex items-center gap-3 py-3">
            <Avatar initials={a.contact.initials} color={a.contact.avatarColor} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate">{a.contact.name}</p>
              <p className="text-xs text-ink-500 truncate flex items-center gap-1">
                <Users size={11} /> {a.at}
              </p>
            </div>
            <span className="chip bg-success-500/10 text-success-600 dark:text-success-500 shrink-0">Connected</span>
          </li>
        ))}
      </ul>
      <button onClick={() => onNavigate('requests')} className="btn-secondary self-start text-xs gap-1.5">
        <UserPlus size={14} /> Manage requests
      </button>
    </WidgetCard>
  );
}
