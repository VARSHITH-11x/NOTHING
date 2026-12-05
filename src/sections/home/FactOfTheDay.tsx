import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { dailyFact } from '@/lib/catalog';
import type { Fact } from '@/lib/types';
import { Sheet } from '@/components/Sheet';

export function FactOfTheDay() {
  const [offset, setOffset] = useState(0); // 0 = today, negative = past days
  const [browseOpen, setBrowseOpen] = useState(false);

  const dateFor = (off: number) => {
    const d = new Date();
    d.setDate(d.getDate() + off);
    return d;
  };

  const date = dateFor(offset);
  const dayKey = date.toISOString().slice(0, 10);
  const fact = useMemo(() => dailyFact(dayKey), [dayKey]);

  const label = offset === 0 ? 'Today' : offset === -1 ? 'Yesterday' : date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });

  return (
    <section className="card p-5 flex flex-col gap-3" aria-label="Fact of the day">
      <header className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Fact of the Day</h2>
        <button className="text-xs text-accent-600 dark:text-accent-400 hover:underline" onClick={() => setBrowseOpen(true)}>
          Previous facts
        </button>
      </header>
      <p className="text-[15px] leading-relaxed">{fact.text}</p>
      <div className="flex items-center gap-2 flex-wrap">
        <span className="chip bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300">{fact.category}</span>
        <span className="text-[11px] text-ink-500">Source: {fact.source}</span>
        <div className="flex-1" />
        <div className="flex items-center gap-1">
          <button
            className="btn-ghost !p-1.5"
            onClick={() => setOffset((o) => o - 1)}
            aria-label={`Previous day fact (${label} is ${fact.category})`}
            disabled={offset <= -30}
          >
            <ChevronLeft size={16} />
          </button>
          <span className="text-xs text-ink-500 w-20 text-center">{label}</span>
          <button className="btn-ghost !p-1.5" onClick={() => setOffset((o) => Math.min(0, o + 1))} aria-label="Next day fact" disabled={offset >= 0}>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <Sheet open={browseOpen} onClose={() => setBrowseOpen(false)} title="Previous facts" widthClass="max-w-lg">
        <FactArchive />
      </Sheet>
    </section>
  );
}

function FactArchive() {
  const archive = useMemo(() => {
    const out: { date: string; fact: Fact }[] = [];
    for (let i = 1; i <= 14; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      out.push({
        date: d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }),
        fact: dailyFact(d.toISOString().slice(0, 10)),
      });
    }
    return out;
  }, []);

  return (
    <ul className="space-y-3">
      {archive.map(({ date, fact }) => (
        <li key={date} className="rounded-lg border divider px-3 py-2.5">
          <p className="text-sm">{fact.text}</p>
          <p className="text-xs text-ink-500 mt-1">{date} · {fact.category} · Source: {fact.source}</p>
        </li>
      ))}
    </ul>
  );
}
