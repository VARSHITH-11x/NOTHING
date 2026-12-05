import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(url, anonKey);

export interface AppUserProfile {
  id: string;
  display_name: string;
  username: string;
  nothing_id: string;
  bio: string;
  avatar_url: string | null;
  techx_linked: boolean;
}

export interface DailyGoal {
  id: string;
  title: string;
  completed: boolean;
}

export interface UserPreferences {
  id: string;
  enabled_widgets: Record<string, boolean>;
  widget_order: string[];
  quote_categories: string[];
  display_density: 'comfortable' | 'compact';
  theme: 'dark' | 'light' | 'system';
}

export async function fetchProfile(): Promise<AppUserProfile | null> {
  const { data, error } = await supabase.from('app_user').select('*').maybeSingle();
  if (error) throw error;
  return data;
}

export async function fetchGoals(): Promise<DailyGoal[]> {
  const { data, error } = await supabase
    .from('daily_goals')
    .select('*')
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function fetchSavedQuoteKeys(): Promise<string[]> {
  const { data, error } = await supabase.from('saved_quotes').select('quote_key');
  if (error) throw error;
  return (data ?? []).map((r: { quote_key: string }) => r.quote_key);
}

export async function fetchPreferences(): Promise<UserPreferences | null> {
  const { data, error } = await supabase.from('user_preferences').select('*').maybeSingle();
  if (error) throw error;
  return data;
}
