import { ArrowRight, Users } from 'lucide-react';
import { conversations } from '@/lib/mockData';
import { Avatar, Flags } from '@/components/ui';
import { EmptyState } from '@/components/States';
import { WidgetCard } from '@/components/WidgetCard';

export function RecentConversations({ onOpen }: { onOpen: (id: string) => void }) {
  const recent = conversations
    .filter((c) => !c.archived)
    .sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0))
    .slice(0, 5);

  return (
    <WidgetCard
      title="Recent Conversations"
      action={
        <button className="text-xs text-accent-600 dark:text-accent-400 hover:underline flex items-center gap-1" onClick={() => onOpen('__all')}>
          View all <ArrowRight size={12} />
        </button>
      }
      compact
    >
      <ul className="divide-y divider -mx-5 px-5">
        {recent.map((c) => {
          const contact = c.participants[0];
          return (
            <li key={c.id}>
              <button
                onClick={() => onOpen(c.id)}
                className="w-full flex items-center gap-3 py-3 text-left hover:bg-ink-50 dark:hover:bg-ink-800/60 transition-colors rounded-lg px-2 -mx-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
              >
                <Avatar initials={contact.initials} color={contact.avatarColor} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    {c.type !== 'personal' && <Users size={12} className="text-ink-400 shrink-0" />}
                    <p className="text-sm font-medium truncate">{c.title}</p>
                    <Flags pinned={c.pinned} muted={c.muted} />
                  </div>
                  <p className="text-xs text-ink-500 truncate">{c.lastMessage}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="text-[11px] text-ink-400">{c.lastMessageAt}</span>
                  {c.unread > 0 && (
                    <span className="min-w-5 h-5 px-1.5 rounded-full bg-accent-600 text-white text-[11px] font-medium flex items-center justify-center" aria-label={`${c.unread} unread`}>
                      {c.unread}
                    </span>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ul>
      {recent.length === 0 && <EmptyState title="No conversations yet" />}
    </WidgetCard>
  );
}
