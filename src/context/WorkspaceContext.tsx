import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { fetchProfile, fetchPreferences, supabase, type AppUserProfile, type UserPreferences } from '@/lib/supabase';

export const DEFAULT_WIDGET_ORDER = [
  'inspiration', 'fact', 'goals', 'conversations', 'connectionActivity', 'activity', 'quickActions',
];
export const ALL_WIDGET_IDS = [...DEFAULT_WIDGET_ORDER, 'weather', 'dailyQuestion', 'music', 'savedQuotesShortcut'] as const;

const DEFAULT_PREFS: UserPreferences = {
  id: '',
  enabled_widgets: {
    inspiration: true,
    fact: true,
    goals: true,
    conversations: true,
    activity: true,
    quickActions: true,
    weather: false,
    dailyQuestion: false,
    music: false,
    savedQuotesShortcut: false,
  },
  widget_order: [...DEFAULT_WIDGET_ORDER],
  quote_categories: [],
  display_density: 'comfortable',
  theme: 'dark',
};

interface Workspace {
  loading: boolean;
  error: string | null;
  profile: AppUserProfile | null;
  setProfile: (p: AppUserProfile) => void;
  prefs: UserPreferences;
  setPrefs: (p: UserPreferences) => void;
  resetPrefs: () => void;
}

const WorkspaceContext = createContext<Workspace>({
  loading: true,
  error: null,
  profile: null,
  setProfile: () => {},
  prefs: DEFAULT_PREFS,
  setPrefs: () => {},
  resetPrefs: () => {},
});

function mergePrefs(saved: UserPreferences | null): UserPreferences {
  if (!saved) return { ...DEFAULT_PREFS, enabled_widgets: { ...DEFAULT_PREFS.enabled_widgets }, widget_order: [...DEFAULT_PREFS.widget_order], quote_categories: [] };
  const enabled = { ...DEFAULT_PREFS.enabled_widgets, ...(saved.enabled_widgets ?? {}) };
  const order: string[] = Array.isArray(saved.widget_order) && saved.widget_order.length
    ? saved.widget_order.filter((w) => ALL_WIDGET_IDS.includes(w as never))
    : [...DEFAULT_WIDGET_ORDER];
  for (const w of ALL_WIDGET_IDS) if (!order.includes(w)) order.push(w);
  return { ...saved, enabled_widgets: enabled, widget_order: order };
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [profile, setProfile] = useState<AppUserProfile | null>(null);
  const [prefs, setPrefsState] = useState<UserPreferences>(() => mergePrefs(null));

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [p, pref] = await Promise.all([fetchProfile(), fetchPreferences()]);
        if (cancelled) return;
        setProfile(p);
        setPrefsState(mergePrefs(pref));
        setError(null);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Could not load your workspace.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  function setPrefs(next: UserPreferences) {
    setPrefsState(next);
    const payload = {
      enabled_widgets: next.enabled_widgets,
      widget_order: next.widget_order,
      quote_categories: next.quote_categories,
      display_density: next.display_density,
      theme: next.theme,
      updated_at: new Date().toISOString(),
    };
    (async () => {
      const existing = await supabase.from('user_preferences').select('id').maybeSingle();
      if (existing.data?.id) {
        await supabase.from('user_preferences').update(payload).eq('id', existing.data.id);
      } else {
        await supabase.from('user_preferences').insert(payload);
      }
    })().catch(() => {
      // kept in local state; will retry on next change
    });
  }

  function resetPrefs() {
    const reset = mergePrefs(null);
    setPrefs(reset);
  }

  const value = useMemo(
    () => ({ loading, error, profile, setProfile, prefs, setPrefs, resetPrefs }),
    [loading, error, profile, prefs],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  return useContext(WorkspaceContext);
}
