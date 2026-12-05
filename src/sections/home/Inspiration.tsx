import { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, Share2, Quote as QuoteIcon } from 'lucide-react';
import { Sheet } from '@/components/Sheet';
import { EmptyState } from '@/components/States';
import { dailyQuote, quotes } from '@/lib/catalog';
import type { Quote } from '@/lib/types';

export function DailyInspiration({
  savedKeys,
  onToggleSave,
}: {
  savedKeys: string[];
  onToggleSave: (key: string) => void;
}) {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const today = new Date().toISOString().slice(0, 10);
  const quote = useMemo(() => dailyQuote(today), [today]);
  const saved = savedKeys.includes(quote.key);

  const share = async () => {
    const text = `"${quote.text}" — ${quote.author ?? 'NOTHING'}`;
    try {
      if (navigator.share) await navigator.share({ text });
      else await navigator.clipboard.writeText(text);
    } catch {
      // share cancelled or clipboard unavailable
    }
  };

  return (
    <section className="card p-5 flex flex-col gap-3" aria-label="Daily inspiration">
      <header className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Daily Inspiration</h2>
        <button className="text-xs text-accent-600 dark:text-accent-400 hover:underline" onClick={() => setArchiveOpen(true)}>
          Archive
        </button>
      </header>
      <QuoteIcon size={18} className="text-accent-500" aria-hidden="true" />
      <blockquote className="text-[15px] leading-relaxed">{quote.text}</blockquote>
      <p className="text-xs text-ink-500">— {quote.author ?? 'Original NOTHING quote'}</p>
      <div className="flex items-center gap-2">
        <span className="chip bg-accent-500/10 text-accent-600 dark:text-accent-400">{quote.category}</span>
        <div className="flex-1" />
        <button onClick={share} className="btn-ghost !p-2" aria-label="Share quote">
          <Share2 size={16} />
        </button>
        <button
          onClick={() => onToggleSave(quote.key)}
          className={`btn-ghost !p-2 ${saved ? 'text-accent-500' : ''}`}
          aria-label={saved ? 'Remove from saved' : 'Save quote'}
          aria-pressed={saved}
        >
          {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
        </button>
      </div>
      <Sheet open={archiveOpen} onClose={() => setArchiveOpen(false)} title="Quote archive" widthClass="max-w-lg">
        <QuoteArchiveBody savedKeys={savedKeys} onToggleSave={onToggleSave} />
      </Sheet>
    </section>
  );
}

function QuoteArchiveBody({ savedKeys, onToggleSave }: { savedKeys: string[]; onToggleSave: (key: string) => void }) {
  const archive = useMemo(() => {
    const out: { date: string; quote: Quote }[] = [];
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      out.push({
        date: d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }),
        quote: dailyQuote(d.toISOString().slice(0, 10)),
      });
    }
    return out;
  }, []);

  return (
    <div className="space-y-2">
      {archive.map(({ date, quote }) => {
        const saved = savedKeys.includes(quote.key);
        return (
          <div key={date} className="flex items-start gap-3 rounded-lg border divider px-3 py-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-sm">{quote.text}</p>
              <p className="text-xs text-ink-500 mt-0.5">{date} · {quote.author ?? 'Original NOTHING quote'}</p>
            </div>
            <button
              onClick={() => onToggleSave(quote.key)}
              className={`btn-ghost !p-1.5 shrink-0 ${saved ? 'text-accent-500' : ''}`}
              aria-label={saved ? 'Remove from saved' : 'Save quote'}
              aria-pressed={saved}
            >
              {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function SavedQuotesCollection({ savedKeys, onToggleSave }: { savedKeys: string[]; onToggleSave: (key: string) => void }) {
  return (
    <section className="card p-5 flex flex-col gap-3" aria-label="Saved quotes">
      <h2 className="text-sm font-semibold">Saved Quotes</h2>
      {savedKeys.length === 0 ? (
        <EmptyState icon={<Bookmark size={22} />} title="Nothing saved yet" body="Tap the bookmark on a quote to start your collection." />
      ) : (
        <ul className="space-y-3">
          {quotes
            .filter((q) => savedKeys.includes(q.key))
            .map((q) => (
              <li key={q.key} className="flex items-start gap-3 border-l-2 border-accent-500/50 pl-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm">{q.text}</p>
                  <p className="text-xs text-ink-500 mt-0.5">— {q.author ?? 'Original NOTHING quote'} · {q.category}</p>
                </div>
                <button onClick={() => onToggleSave(q.key)} className="btn-ghost !p-1.5 text-accent-500" aria-label="Remove from saved">
                  <BookmarkCheck size={15} />
                </button>
              </li>
            ))}
        </ul>
      )}
    </section>
  );
}
