import { BellOff, Search, Trash2, UserMinus } from 'lucide-react';
import type { Conversation } from '@/lib/types';
import { Avatar } from '@/components/ui';
import { Sheet } from '@/components/Sheet';

export function ConversationInfo({
  conversation,
  open,
  onClose,
}: {
  conversation: Conversation | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!conversation) return null;
  const contact = conversation.participants[0];

  return (
    <Sheet open={open} onClose={onClose} title="Conversation information" side="right">
      <div className="space-y-5">
        <div className="flex flex-col items-center gap-2 text-center">
          <Avatar initials={contact.initials} color={contact.avatarColor} size="xl" online={conversation.type === 'personal'} />
          <div>
            <p className="font-semibold">{conversation.title}</p>
            <p className="text-sm text-ink-500">
              {conversation.type === 'personal'
                ? `@${contact.username} · ${contact.nothingId}`
                : conversation.type === 'group'
                  ? `Group · ${conversation.memberCount} members`
                  : `Channel · ${conversation.memberCount} followers`}
            </p>
          </div>
        </div>

        {conversation.type === 'personal' && (
          <div className="card px-3 py-2.5 flex items-center justify-between">
            <span className="text-sm text-ink-500">NOTHING ID</span>
            <span className="font-mono text-xs">{contact.nothingId}</span>
          </div>
        )}

        <section aria-label="Participants">
          <h3 className="text-xs font-semibold text-ink-500 uppercase tracking-wide mb-2">
            {conversation.type === 'personal' ? 'Participants' : 'People'}
          </h3>
          <ul className="space-y-1">
            <li className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-ink-100 dark:hover:bg-ink-800">
              <Avatar initials="NO" color="bg-accent-600" size="sm" />
              <div>
                <p className="text-sm font-medium">You</p>
                <p className="text-xs text-ink-500">nova.nothing</p>
              </div>
            </li>
            <li className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-ink-100 dark:hover:bg-ink-800">
              <Avatar initials={contact.initials} color={contact.avatarColor} size="sm" />
              <div>
                <p className="text-sm font-medium">{contact.name}</p>
                <p className="text-xs text-ink-500">@{contact.username}</p>
              </div>
            </li>
          </ul>
        </section>

        <section aria-label="Conversation settings" className="card divide-y divider">
          <InfoRow icon={<BellOff size={15} />} label="Mute notifications" />
          <InfoRow icon={<UserMinus size={15} />} label="Remove from contacts" />
          <InfoRow icon={<Search size={15} />} label="Search in conversation" />
          <InfoRow icon={<Trash2 size={15} />} label="Delete conversation" danger />
        </section>

        <p className="text-[11px] text-ink-500 text-center">
          Prototype note: messages are displayed for design purposes only and are not end-to-end encrypted yet.
        </p>
      </div>
    </Sheet>
  );
}

function InfoRow({ icon, label, danger }: { icon: React.ReactNode; label: string; danger?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors ${danger ? 'text-danger-500' : ''}`}>
      <span className="text-ink-400">{icon}</span>
      {label}
    </button>
  );
}
