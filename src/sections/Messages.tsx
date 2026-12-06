import { useEffect, useState } from 'react';
import { MessageSquarePlus, Search } from 'lucide-react';
import { ConversationList } from './messages/ConversationList';
import { ChatView } from './messages/ChatView';
import { ConversationInfo } from './messages/ConversationInfo';
import { conversations } from '@/lib/mockData';
import type { Conversation } from '@/lib/types';
import { EmptyState } from '@/components/States';

export function Messages() {
  const [active, setActive] = useState<Conversation | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent).detail as string;
      const c = conversations.find((x) => x.id === id);
      if (c) {
        setActive(c);
        setMobileChatOpen(true);
      }
    };
    window.addEventListener('nothing:open-conversation', handler);
    return () => window.removeEventListener('nothing:open-conversation', handler);
  }, []);

  return (
    <div className="h-screen flex">
      <div
        className={`w-full lg:w-96 shrink-0 border-r divider h-full ${mobileChatOpen ? 'hidden lg:block' : 'block'}`}
      >
        <div className="flex items-center justify-between px-4 h-16 border-b divider">
          <h1 className="text-lg font-semibold">Messages</h1>
          <button className="btn-primary !p-2" aria-label="New conversation">
            <MessageSquarePlus size={18} />
          </button>
        </div>
        <div className="h-[calc(100%-4rem)]">
          <ConversationList
            activeId={active?.id ?? null}
            onSelect={(c) => {
              setActive(c);
              setMobileChatOpen(true);
            }}
          />
        </div>
      </div>

      <div className={`flex-1 h-full min-w-0 ${mobileChatOpen ? 'block' : 'hidden lg:block'}`}>
        {active ? (
          <ChatView
            conversation={active}
            onBack={() => setMobileChatOpen(false)}
            onOpenInfo={() => setInfoOpen(true)}
          />
        ) : (
          <div className="h-full hidden lg:flex items-center justify-center">
            <EmptyState
              icon={<Search size={24} />}
              title="Select a conversation"
              body="Pick a chat from the list to see the message history."
            />
          </div>
        )}
      </div>

      <ConversationInfo conversation={active} open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  );
}
