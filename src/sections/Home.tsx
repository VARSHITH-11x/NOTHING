import { useEffect, useMemo, useState } from 'react';
import { Activity, Bookmark } from 'lucide-react';
import { HomeHeader } from './home/HomeHeader';
import { DailyInspiration, SavedQuotesCollection } from './home/Inspiration';import { FactOfTheDay } from './home/FactOfTheDay';
import { DailyGoals } from './home/DailyGoals';
import { RecentConversations } from './home/RecentConversations';
import { ConnectionActivity } from './home/ConnectionActivity';
import { QuickActions } from './home/QuickActions';
import { DailyQuestion, MusicRecommendation, SavedQuotesShortcut, WeatherWidget } from './home/OptionalWidgets';
import { CustomiseButton, CustomisePanel } from './home/CustomisePanel';
import { Sheet } from '@/components/Sheet';
import { WidgetCard } from '@/components/WidgetCard';
import { ErrorState, Spinner } from '@/components/States';
import { useWorkspace } from '@/context/WorkspaceContext';
import { supabase } from '@/lib/supabase';
import { recentActivity } from '@/lib/mockData';
import type { Section } from '@/lib/types';

export function Home({ onNavigate }: { onNavigate: (s: Section) => void }) {
  const { loading, error, prefs } = useWorkspace();
  const [savedKeys, setSavedKeys] = useState<string[]>([]);
  const [savedLoaded, setSavedLoaded] = useState(false);
  const [customiseOpen, setCustomiseOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('saved_quotes').select('quote_key').order('saved_at', { ascending: false });
      if (data) setSavedKeys(data.map((r: { quote_key: string }) => r.quote_key));
      setSavedLoaded(true);
    })();
  }, []);

  const toggleSave = async (key: string) => {
    const saved = savedKeys.includes(key);
    setSavedKeys((k) => (saved ? k.filter((x) => x !== key) : [key, ...k]));
    if (saved) {
      await supabase.from('saved_quotes').delete().eq('quote_key', key);
    } else {
      await supabase.from('saved_quotes').insert({ quote_key: key });
    }
  };

  const openConversation = (id: string) => {
    if (id === '__all') {
      onNavigate('messages');
      return;
    }
    // Route to Messages for now; opening a specific chat lands in Messages.
    onNavigate('messages');
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent('nothing:open-conversation', { detail: id }));
    }, 0);
  };

  const quickAction = (id: string) => {
    if (id === 'connect' || id === 'search') onNavigate('requests');
    else onNavigate('messages');
  };

  const widgets = useMemo(() => {
    const map: Record<string, React.ReactNode> = {
      inspiration: <DailyInspiration savedKeys={savedKeys} onToggleSave={toggleSave} />,
      fact: <FactOfTheDay />,
      goals: <DailyGoals />,
      conversations: <RecentConversations onOpen={openConversation} />,
      connectionActivity: <ConnectionActivity onNavigate={onNavigate} />,
      activity: (
        <WidgetCard title="Recent Activity" compact>
          <ul className="divide-y divider -mx-5 px-5">
            {recentActivity.map((a) => (
              <li key={a.id} className="flex items-center gap-3 py-2.5">
                <Activity size={15} className="text-ink-400 shrink-0" />
                <p className="text-sm flex-1 min-w-0 truncate">{a.text}</p>
                <span className="text-[11px] text-ink-400 shrink-0">{a.time}</span>
              </li>
            ))}
          </ul>
        </WidgetCard>
      ),
      quickActions: <QuickActions onAction={quickAction} />,
      weather: <WeatherWidget />,
      dailyQuestion: <DailyQuestion />,
      music: <MusicRecommendation />,
      savedQuotesShortcut: <SavedQuotesShortcut onOpen={() => setSavedOpen(true)} />,
    };
    return prefs.widget_order.filter((id) => prefs.enabled_widgets[id]).map((id) => ({ id, node: map[id] }));
  }, [prefs, savedKeys]);

  if (loading) return <Spinner label="Loading your home" />;
  if (error) return <ErrorState message={error} />;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8">
      <HomeHeader onNavigate={onNavigate} />

      <div className="flex justify-between items-center mt-6 mb-4 gap-2">
        <h2 className="sr-only">Your day</h2>
        <CustomiseButton onClick={() => setCustomiseOpen(true)} />
      </div>

      {!savedLoaded ? null : (
        <div className={`grid gap-4 ${prefs.display_density === 'compact' ? 'md:grid-cols-2 xl:grid-cols-3' : 'md:grid-cols-2 xl:grid-cols-3'}`}>
          {widgets.map(({ id, node }) => (
            <div key={id} className={id === 'goals' ? 'md:col-span-2 xl:col-span-1' : ''}>
              {node}
            </div>
          ))}
          {widgets.length === 0 && (
            <div className="md:col-span-2 xl:col-span-3">
              <div className="card p-10 flex flex-col items-center gap-3 text-center">
                <Bookmark size={22} className="text-ink-400" />
                <p className="text-sm font-medium">All widgets are hidden</p>
                <p className="text-xs text-ink-500">Enable widgets from the Customise panel to bring your home back.</p>
                <CustomiseButton onClick={() => setCustomiseOpen(true)} />
              </div>
            </div>
          )}
        </div>
      )}

      <CustomisePanel open={customiseOpen} onClose={() => setCustomiseOpen(false)} savedQuotesOpen={() => setSavedOpen(true)} />
      <Sheet open={savedOpen} onClose={() => setSavedOpen(false)} title="Saved quotes" widthClass="max-w-lg">
        <SavedQuotesCollection savedKeys={savedKeys} onToggleSave={toggleSave} />
      </Sheet>
    </div>
  );
}
