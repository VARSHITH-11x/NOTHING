import { useMemo, useState } from 'react';
import { Megaphone, Users, UserRound } from 'lucide-react';
import { conversations } from '@/lib/mockData';
import { Avatar, Flags } from '@/components/ui';
import { EmptyState } from '@/components/States';
import type { Conversation } from '@/lib/types';

export type MessageFilter = 'all' | 'personal' | 'groups' | 'channels' | 'archived';

const FILTERS: { id: MessageFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'personal', label: 'Personal' },
  { id: 'groups', label: 'Groups' },
  { id: 'channels', label: 'Channels' },
  { id: 'archived', label: 'Archived' },
];

export function ConversationList({
  activeId,
  onSelect,
}: {
  activeId: string | null;
  onSelect: (c: Conversation) => void;
}) {
  const [filter, setFilter] = useState<MessageFilter>('all');
  const [query, setQuery] = useState('');

  const list = useMemo(() => {
    let out = conversations;
    if (filter === 'personal') out = out.filter((c) => c.type === 'personal' && !c.archived);
    else if (filter === 'groups') out = out.filter((c) => c.type === 'group' && !c.archived);
    else if (filter === 'channels') out = out.filter((c) => c.type === 'channel' && !c.archived);
    else if (filter === 'archived') out = out.filter((c) => c.archived);
    else out = out.filter((c) => !c.archived);
    if (query.trim()) {
      const q = query.toLowerCase();
      out = out.filter((c) => c.title.toLowerCase().includes(q) || c.lastMessage.toLowerCase().includes(q));
    }
    return [...out].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));
  }, [filter, query]);

  return (
    <div className="flex flex-col h-full min-h-0">
      <div className="p-3 space-y-2 border-b divider">
        <input
          type="search"
          className="input"
          placeholder="Search conversations…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search conversations"
        />
        <div className="flex gap-1.5 overflow-x-auto pb-0.5" role="tablist" aria-label="Conversation filters">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`chip shrink-0 px-3 py-1.5 border transition-colors ${
                filter === f.id
                  ? 'border-accent-500 bg-accent-500/10 text-accent-600 dark:text-accent-400'
                  : 'divider text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {list.length === 0 ? (
          <EmptyState title="No conversations found" body={query ? 'Try a different search.' : 'Start a new chat to see it here.'} />
        ) : (
          <ul className="divide-y divider">
            {list.map((c) => {
              const contact = c.participants[0];
              const active = activeId === c.id;
              return (
                <li key={c.id}>
                  <button
                    onClick={() => onSelect(c)}
                    aria-current={active ? 'true' : undefined}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-500 ${
                      active ? 'bg-accent-500/10' : 'hover:bg-ink-50 dark:hover:bg-ink-800/60'
                    }`}
                  >
                    {c.type === 'personal' ? (
                      <Avatar initials={contact.initials} color={contact.avatarColor} />
                    ) : (
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white ${c.type === 'group' ? 'bg-ink-600' : 'bg-ink-500'}`}>
                        {c.type === 'group' ? <Users size={16} /> : <Megaphone size={16} />}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <p className={`text-sm truncate ${c.unread ? 'font-semibold' : 'font-medium'}`}>{c.title}</p>
                        <Flags pinned={c.pinned} muted={c.muted} />
                      </div>
                      <p className={`text-xs truncate ${c.unread ? 'text-ink-700 dark:text-ink-200' : 'text-ink-500'}`}>{c.lastMessage}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span className="text-[11px] text-ink-400">{c.lastMessageAt}</span>
                      {c.unread > 0 && (
                        <span className="min-w-5 h-5 px-1.5 rounded-full bg-accent-600 text-white text-[11px] font-medium flex items-center justify-center" aria-label={`${c.unread} unread messages`}>
                          {c.unread}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
