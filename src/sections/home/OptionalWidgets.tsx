import { useEffect, useState } from 'react';
import { CloudSun, MapPin, Music2, RefreshCw, X, HelpCircle } from 'lucide-react';
import { WidgetCard } from '@/components/WidgetCard';

export function WeatherWidget() {
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [loc, setLoc] = useState<string>('');
  const [data, setData] = useState<{ temperature: number; description: string; max: number; min: number } | null>(null);

  const load = async (lat: number, lon: number, place: string) => {
    setState('loading');
    try {
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_max,temperature_min&timezone=auto&forecast_days=1`);
      if (!res.ok) throw new Error();
      const json = await res.json();
      if (!json?.current || !json?.daily) throw new Error();
      const codes: Record<number, string> = {
        0: 'Clear sky', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast',
        45: 'Fog', 51: 'Light drizzle', 61: 'Rain', 71: 'Snow', 80: 'Showers',
      };
      setData({
        temperature: Math.round(json.current.temperature_2m),
        description: codes[json.current.weather_code] ?? 'Changing conditions',
        max: Math.round(json.daily.temperature_max[0]),
        min: Math.round(json.daily.temperature_min[0]),
      });
      setLoc(place);
      setState('ready');
    } catch {
      setState('error');
    }
  };

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setState('error');
      return;
    }
    setState('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => load(pos.coords.latitude, pos.coords.longitude, 'Your location'),
      () => setState('error'),
      { timeout: 8000 },
    );
  };

  if (state === 'idle') {
    return (
      <WidgetCard title="Weather" compact>
        <div className="flex flex-col items-center gap-3 py-2 text-center">
          <CloudSun size={22} className="text-ink-400" />
          <p className="text-sm text-ink-500">Weather is off by default. Enable it to see today's forecast at your location.</p>
          <div className="flex gap-2">
            <button onClick={useMyLocation} className="btn-primary text-xs">Use my location</button>
            <button onClick={() => load(51.5074, -0.1278, 'London')} className="btn-secondary text-xs">London</button>
          </div>
          <p className="text-[11px] text-ink-400">Only loads a forecast when you choose a location.</p>
        </div>
      </WidgetCard>
    );
  }

  return (
    <WidgetCard
      title="Weather"
      action={
        <span className="flex items-center gap-1 text-xs text-ink-500">
          <MapPin size={12} /> {loc}
        </span>
      }
      compact
    >
      {state === 'loading' && <div className="py-4 text-center text-sm text-ink-500 animate-pulse-soft">Loading forecast…</div>}
      {state === 'error' && (
        <div className="flex flex-col items-center gap-2 py-2 text-center">
          <p className="text-sm text-danger-500">Could not load the forecast.</p>
          <button onClick={() => setState('idle')} className="btn-secondary text-xs">Choose location again</button>
        </div>
      )}
      {state === 'ready' && data && (
        <div className="flex items-center gap-4">
          <CloudSun size={36} className="text-accent-500" />
          <div>
            <p className="text-2xl font-semibold">{data.temperature}°C</p>
            <p className="text-xs text-ink-500">{data.description} · H {data.max}° L {data.min}°</p>
          </div>
        </div>
      )}
    </WidgetCard>
  );
}

const QUESTIONS = [
  'What is one thing you want to learn this month?',
  'Which conversation are you most grateful for?',
  'What would make today feel finished?',
  'Who would you like to hear from more often?',
];

export function DailyQuestion() {
  const today = new Date().toISOString().slice(0, 10);
  const q = QUESTIONS[new Date(today).getDate() % QUESTIONS.length];
  const [answer, setAnswer] = useState('');
  const [saved, setSaved] = useState<string | null>(() => localStorage.getItem('nothing-dq-' + today));

  return (
    <WidgetCard title="Daily Question" compact>
      <div className="flex items-start gap-2">
        <HelpCircle size={18} className="text-accent-500 mt-0.5 shrink-0" />
        <p className="text-[15px]">{q}</p>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!answer.trim()) return;
          localStorage.setItem('nothing-dq-' + today, answer.trim());
          setSaved(answer.trim());
        }}
        className="flex flex-col gap-2"
      >
        {saved ? (
          <div className="flex items-start gap-2 rounded-lg bg-ink-100 dark:bg-ink-800 px-3 py-2">
            <p className="text-sm flex-1">{saved}</p>
            <button
              type="button"
              onClick={() => { localStorage.removeItem('nothing-dq-' + today); setSaved(null); setAnswer(''); }}
              className="btn-ghost !p-1"
              aria-label="Clear answer"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <>
            <textarea
              className="input min-h-16 resize-none"
              placeholder="Your answer…"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              aria-label="Your answer"
            />
            <button type="submit" className="btn-primary text-xs self-start" disabled={!answer.trim()}>
              Save answer
            </button>
          </>
        )}
      </form>
    </WidgetCard>
  );
}

const PICKS = [
  { title: 'Weightless', artist: 'Marconi Union', why: 'A calm ambient pick for focused afternoons.' },
  { title: 'Night Owl', artist: 'Galimatias', why: 'Soft, late-night groove for winding down.' },
  { title: 'Experience', artist: 'Ludovico Einaudi', why: 'Piano that pairs well with a quiet walk.' },
];

export function MusicRecommendation() {
  const today = new Date().getDate();
  const pick = PICKS[today % PICKS.length];
  return (
    <WidgetCard title="Music Recommendation" compact>
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-lg bg-accent-500/10 flex items-center justify-center shrink-0">
          <Music2 size={20} className="text-accent-500" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium truncate">{pick.title}</p>
          <p className="text-xs text-ink-500 truncate">{pick.artist}</p>
        </div>
      </div>
      <p className="text-xs text-ink-500">{pick.why}</p>
    </WidgetCard>
  );
}

export function SavedQuotesShortcut({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="card p-4 flex items-center gap-3 text-left hover:bg-ink-50 dark:hover:bg-ink-800/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 w-full"
      aria-label="Open saved quotes"
    >
      <div className="h-10 w-10 rounded-lg bg-accent-500/10 flex items-center justify-center shrink-0">
        <BookmarkIcon />
      </div>
      <div>
        <p className="text-sm font-medium">Saved Quotes</p>
        <p className="text-xs text-ink-500">Open your collection</p>
      </div>
    </button>
  );
}

function BookmarkIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent-500" aria-hidden="true">
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  );
}

export function RefreshButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="btn-ghost !p-2" aria-label="Refresh widgets">
      <RefreshCw size={16} />
    </button>
  );
}
