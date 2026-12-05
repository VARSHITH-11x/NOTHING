import { useState } from 'react';
import { Ban, Check, Copy, Check as CheckIcon, QrCode, Search, ShieldBan, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { blockedUsers as blockedSeed, connectionRequests as requestsSeed } from '@/lib/mockData';
import type { ConnectionRequest } from '@/lib/types';
import { Avatar } from '@/components/ui';
import { EmptyState, InlineSpinner } from '@/components/States';
import { Sheet } from '@/components/Sheet';

type Tab = 'incoming' | 'sent' | 'blocked';

export function Requests() {
  const [tab, setTab] = useState<Tab>('incoming');
  const [query, setQuery] = useState('');
  const [loading] = useState(false);
  const [requests, setRequests] = useState<ConnectionRequest[]>(requestsSeed);
  const [qrOpen, setQrOpen] = useState(false);
  const [found, setFound] = useState<{ name: string; id: string } | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [copied, setCopied] = useState(false);

  const incoming = requests.filter((r) => r.direction === 'incoming');
  const sent = requests.filter((r) => r.direction === 'sent');

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    // Design-preview lookup: matches the seeded demo roster, not a live directory.
    const hit = ['milo.nth', 'NTH-4A2D-77KQ', 'juna.nth', 'NTH-9T3M-21BC', 'omar.nth', 'NTH-2W5S-88JH'];
    if (hit.some((h) => h.toLowerCase() === q)) {
      setFound({ name: q.includes('nth-') ? 'Milo Berg' : q.split('.')[0][0].toUpperCase() + q.split('.')[0].slice(1) + ' Berg', id: q });
      setNotFound(false);
    } else {
      setFound(null);
      setNotFound(true);
    }
  };

  const respond = (id: string, accept: boolean) => {
    setRequests((rs) => rs.filter((r) => r.id !== id || accept === false));
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-8">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-semibold">Requests</h1>
        <button onClick={() => setQrOpen(true)} className="btn-secondary text-sm gap-1.5">
          <QrCode size={16} /> QR connect
        </button>
      </div>

      <form onSubmit={search} className="mt-5 flex gap-2" aria-label="Search by NOTHING username or ID">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" aria-hidden="true" />
          <input
            className="input pl-9"
            placeholder="Find by username or NOTHING ID…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Username or NOTHING ID"
          />
        </div>
        <button type="submit" className="btn-primary shrink-0">Find</button>
      </form>

      {found && (
        <div className="mt-3 card p-3 flex items-center gap-3 animate-fade-in">
          <Avatar initials={found.name.split(' ').map((p) => p[0]).join('')} color="bg-emerald-600" size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{found.name}</p>
            <p className="text-xs text-ink-500 truncate font-mono">{found.id}</p>
          </div>
          <button className="btn-primary text-xs">Connect</button>
        </div>
      )}
      {notFound && (
        <p className="mt-3 text-xs text-ink-500">No user matches "{query}" in the design-preview directory.</p>
      )}

      <div className="mt-6 flex gap-1.5" role="tablist" aria-label="Request tabs">
        {(['incoming', 'sent', 'blocked'] as Tab[]).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`chip px-3.5 py-1.5 border capitalize transition-colors ${
              tab === t
                ? 'border-accent-500 bg-accent-500/10 text-accent-600 dark:text-accent-400'
                : 'divider text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800'
            }`}
          >
            {t === 'incoming' ? `Incoming (${incoming.length})` : t === 'sent' ? `Sent (${sent.length})` : `Blocked (${blockedSeed.length})`}
          </button>
        ))}
      </div>

      <div className="mt-4">
        {loading ? (
          <InlineSpinner />
        ) : tab === 'blocked' ? (
          blockedSeed.length === 0 ? (
            <EmptyState icon={<ShieldBan size={22} />} title="No blocked users" body="People you block will appear here." />
          ) : (
            <ul className="space-y-2">
              {blockedSeed.map((b) => (
                <li key={b.id} className="card p-3 flex items-center gap-3">
                  <Avatar initials={b.contact.initials} color={b.contact.avatarColor} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{b.contact.name}</p>
                    <p className="text-xs text-ink-500 truncate">Blocked {b.blockedAt}{b.reason ? ` · ${b.reason}` : ''}</p>
                  </div>
                  <button className="btn-secondary text-xs">Unblock</button>
                </li>
              ))}
            </ul>
          )
        ) : (
          (() => {
            const list = tab === 'incoming' ? incoming : sent;
            if (list.length === 0) {
              return (
                <EmptyState
                  icon={<QrCode size={22} />}
                  title={tab === 'incoming' ? 'No incoming requests' : 'No sent requests'}
                  body={tab === 'incoming' ? 'When someone asks to connect, the request shows up here.' : 'Requests you send to other people will appear here.'}
                />
              );
            }
            return (
              <ul className="space-y-2">
                {list.map((r) => (
                  <li key={r.id} className="card p-4">
                    <div className="flex items-center gap-3">
                      <Avatar initials={r.contact.initials} color={r.contact.avatarColor} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{r.contact.name}</p>
                        <p className="text-xs text-ink-500 truncate">@{r.contact.username} · {r.contact.nothingId}</p>
                      </div>
                      <span className="text-[11px] text-ink-400 shrink-0">{r.receivedAt}</span>
                    </div>
                    {r.note && <p className="text-sm mt-2.5 text-ink-600 dark:text-ink-300">"{r.note}"</p>}
                    {tab === 'incoming' ? (
                      <div className="flex gap-2 mt-3">
                        <button onClick={() => respond(r.id, true)} className="btn-primary text-xs flex-1 gap-1.5">
                          <Check size={14} /> Accept
                        </button>
                        <button onClick={() => respond(r.id, false)} className="btn-secondary text-xs flex-1 gap-1.5">
                          <X size={14} /> Reject
                        </button>
                        <button className="btn-danger text-xs gap-1.5" aria-label={`Block ${r.contact.name}`}>
                          <Ban size={14} /> Block
                        </button>
                        <button className="btn-ghost !p-2" aria-label={`Report ${r.contact.name}`} title="Report">
                          <ShieldBan size={15} />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2 mt-3">
                        <button onClick={() => respond(r.id, false)} className="btn-secondary text-xs flex-1">
                          Cancel request
                        </button>
                        <button className="btn-ghost !p-2" aria-label={`Report ${r.contact.name}`} title="Report">
                          <ShieldBan size={15} />
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            );
          })()
        )}
      </div>

      <Sheet open={qrOpen} onClose={() => setQrOpen(false)} title="QR connection">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="card p-4">
            <QRCodeSVG value="https://nothing.app/connect/NTH-8Q3K-92XF" size={168} bgColor="transparent" fgColor="currentColor" className="text-ink-900 dark:text-ink-100" />
          </div>
          <div>
            <p className="text-sm font-medium">Your connection code</p>
            <p className="text-xs text-ink-500 mt-0.5">Others can scan this to send you a connection request - no phone number needed.</p>
          </div>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText('NTH-8Q3K-92XF');
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              } catch {
                // clipboard unavailable
              }
            }}
            className="btn-secondary text-xs gap-1.5"
          >
            {copied ? <CheckIcon size={14} className="text-success-500" /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy your NOTHING ID'}
          </button>
        </div>
      </Sheet>
    </div>
  );
}
