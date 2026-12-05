import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, CheckCheck, Info, Mic, MoreVertical, Paperclip, Phone, Plus, Send,
  Smile, SquarePen, Video, X,
} from 'lucide-react';
import type { ChatMessage, Conversation } from '@/lib/types';
import { Avatar } from '@/components/ui';
import { EmptyState } from '@/components/States';

export function ChatView({
  conversation,
  onBack,
  onOpenInfo,
}: {
  conversation: Conversation;
  onBack: () => void;
  onOpenInfo: () => void;
}) {
  const [draft, setDraft] = useState('');
  const [recording, setRecording] = useState(false);
  const [replyTo, setReplyTo] = useState<ChatMessage | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>(conversation.messages);
  const [emojiFor, setEmojiFor] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(conversation.messages);
    setReplyTo(null);
  }, [conversation]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [
      ...m,
      {
        id: `local-${Date.now()}`,
        author: 'me',
        text,
        time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }),
        reactions: [],
        replyTo: replyTo ? { author: replyTo.author === 'me' ? 'You' : (replyTo.author as { name: string }).name, text: replyTo.text } : undefined,
      },
    ]);
    setDraft('');
    setReplyTo(null);
  };

  const react = (msgId: string, emoji: string) => {
    setMessages((ms) =>
      ms.map((m) => {
        if (m.id !== msgId) return m;
        const existing = m.reactions.find((r) => r.emoji === emoji);
        return {
          ...m,
          reactions: existing
            ? m.reactions.map((r) => (r.emoji === emoji ? { ...r, count: r.count + 1 } : r))
            : [...m.reactions, { emoji, count: 1 }],
        };
      }),
    );
    setEmojiFor(null);
  };

  const contact = conversation.participants[0];

  return (
    <div className="flex flex-col h-full min-h-0">
      <header className="flex items-center gap-3 px-4 h-16 border-b divider shrink-0">
        <button onClick={onBack} className="btn-ghost !p-2 lg:hidden" aria-label="Back to conversations">
          <ArrowLeft size={18} />
        </button>
        <Avatar initials={contact.initials} color={contact.avatarColor} size="sm" online={conversation.type === 'personal'} />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold truncate">{conversation.title}</p>
          <p className="text-xs text-ink-500 truncate">
            {conversation.type === 'personal'
              ? `@${contact.username}`
              : conversation.type === 'group'
                ? `${conversation.memberCount} members`
                : `${conversation.memberCount} followers`}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button className="btn-ghost !p-2 hidden sm:inline-flex" aria-label="Call"><Phone size={18} /></button>
          <button className="btn-ghost !p-2 hidden sm:inline-flex" aria-label="Video call"><Video size={18} /></button>
          <button onClick={onOpenInfo} className="btn-ghost !p-2" aria-label="Conversation information">
            <Info size={18} />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto min-h-0 px-4 py-4 space-y-4">
        {messages.length === 0 ? (
          <EmptyState title="No messages yet" body="Say hello - this is the start of your conversation." />
        ) : (
          messages.map((m) => {
            const mine = m.author === 'me';
            const authorName = mine ? 'You' : (m.author as { name: string }).name;
            return (
              <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] sm:max-w-md ${mine ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  {replyTo && m.replyTo && (
                    <p className="text-[11px] text-ink-400">Replying to you</p>
                  )}
                  <div
                    className={`group relative rounded-2xl px-3.5 py-2.5 text-sm ${
                      mine
                        ? 'bg-accent-600 text-white rounded-br-md'
                        : 'bg-white dark:bg-ink-800 border divider rounded-bl-md'
                    }`}
                  >
                    {!mine && conversation.type !== 'personal' && (
                      <p className="text-[11px] font-semibold text-accent-600 dark:text-accent-400 mb-0.5">{authorName}</p>
                    )}
                    {m.replyTo && (
                      <div className="border-l-2 border-current/30 pl-2 mb-1.5 opacity-70 text-xs">
                        <p className="font-medium">{m.replyTo.author}</p>
                        <p className="truncate">{m.replyTo.text}</p>
                      </div>
                    )}
                    {m.attachment?.type === 'voice' ? (
                      <div className="flex items-center gap-2 min-w-36">
                        <button className={`h-8 w-8 rounded-full flex items-center justify-center ${mine ? 'bg-white/20' : 'bg-accent-500/10 text-accent-600 dark:text-accent-400'}`} aria-label="Play voice message">
                          <Play />
                        </button>
                        <div className="flex-1 flex items-center gap-0.5" aria-hidden="true">
                          {[8, 14, 10, 18, 12, 20, 9, 15, 11, 17, 7, 13].map((h, i) => (
                            <span key={i} className={`w-0.5 rounded-full ${mine ? 'bg-white/60' : 'bg-ink-300'}`} style={{ height: h }} />
                          ))}
                        </div>
                        <span className="text-[11px] opacity-70">{m.attachment.meta}</span>
                      </div>
                    ) : m.attachment?.type === 'image' ? (
                      <div className="rounded-lg overflow-hidden">
                        <div className="h-32 w-56 bg-ink-200 dark:bg-ink-700 flex items-center justify-center text-ink-500 text-xs">Photo</div>
                        <p className="text-[11px] opacity-70 mt-1">{m.attachment.name} · {m.attachment.meta}</p>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{m.text}</p>
                    )}
                    <div className={`flex items-center gap-1 mt-1 text-[10px] ${mine ? 'text-white/70' : 'text-ink-400'}`}>
                      <span>{m.time}</span>
                      {mine && <CheckCheck size={11} />}
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {m.reactions.map((r) => (
                      <button key={r.emoji} onClick={() => react(m.id, r.emoji)} className="chip bg-ink-100 dark:bg-ink-800 border divider hover:bg-ink-200 dark:hover:bg-ink-700" aria-label={`Reaction ${r.emoji}, ${r.count}`}>
                        {r.emoji} {r.count}
                      </button>
                    ))}
                    <button
                      onClick={() => setEmojiFor(emojiFor === m.id ? null : m.id)}
                      className="opacity-0 group-hover:opacity-100 focus:opacity-100 btn-ghost !p-1"
                      aria-label="Add reaction"
                    >
                      <Smile size={13} />
                    </button>
                    <button
                      onClick={() => setReplyTo(m)}
                      className="opacity-0 group-hover:opacity-100 focus:opacity-100 btn-ghost !p-1"
                      aria-label="Reply to message"
                    >
                      <Reply size={13} />
                    </button>
                  </div>
                  {emojiFor === m.id && (
                    <div className="flex gap-1 card p-1.5 shadow-lg animate-fade-in">
                      {['👍', '❤️', '😄', '😮', '😢'].map((e) => (
                        <button key={e} onClick={() => react(m.id, e)} className="btn-ghost !p-1.5 text-base" aria-label={`React ${e}`}>
                          {e}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      <div className="border-t divider p-3 shrink-0">
        {replyTo && (
          <div className="flex items-center gap-2 mb-2 rounded-lg bg-ink-100 dark:bg-ink-800 px-3 py-1.5">
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-medium">Replying to {replyTo.author === 'me' ? 'yourself' : (replyTo.author as { name: string }).name}</p>
              <p className="text-xs text-ink-500 truncate">{replyTo.text}</p>
            </div>
            <button onClick={() => setReplyTo(null)} className="btn-ghost !p-1" aria-label="Cancel reply">
              <X size={14} />
            </button>
          </div>
        )}
        <form onSubmit={send} className="flex items-end gap-2">
          <div className="flex items-center gap-1">
            <button type="button" className="btn-ghost !p-2" aria-label="Attach file">
              <Paperclip size={18} />
            </button>
            <button type="button" className="btn-ghost !p-2" aria-label="Add attachment">
              <Plus size={18} />
            </button>
          </div>
          <textarea
            className="input resize-none min-h-10 max-h-32 py-2"
            rows={1}
            placeholder="Write a message…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                send(e as unknown as React.FormEvent);
              }
            }}
            aria-label="Message composer"
          />
          {draft.trim() ? (
            <button type="submit" className="btn-primary !p-2.5 shrink-0" aria-label="Send message">
              <Send size={16} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setRecording((r) => !r)}
              className={`btn-secondary !p-2.5 shrink-0 ${recording ? '!border-danger-500 text-danger-500' : ''}`}
              aria-label={recording ? 'Stop recording' : 'Record voice message'}
              aria-pressed={recording}
            >
              <Mic size={16} />
            </button>
          )}
        </form>
        {recording && (
          <p className="text-xs text-danger-500 mt-2 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-danger-500 animate-pulse-soft" aria-hidden="true" />
            Recording voice message… tap the mic to stop.
          </p>
        )}
      </div>
    </div>
  );
}

function Play() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function Reply({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 17 4 12 9 7" />
      <path d="M20 18v-2a4 4 0 0 0-4-4H4" />
    </svg>
  );
}
