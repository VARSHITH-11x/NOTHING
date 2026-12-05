import { Bell, Search } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { Avatar } from '../components/ui';

function greetingFor(hour: number) {
  if (hour < 5) return 'Good night';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function HomeHeader({ onNavigate }: { onNavigate: (s: 'profile') => void }) {
  const { profile } = useWorkspace();
  const now = new Date();
  const greeting = greetingFor(now.getHours());
  const date = now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <header className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-ink-500">{date}</p>
          <h1 className="text-xl sm:text-2xl font-semibold truncate">
            {greeting}, {profile?.display_name ?? 'Nova'}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-ghost !p-2.5 relative" aria-label="Notifications">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-danger-500" />
          </button>
          <button onClick={() => onNavigate('profile')} className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500" aria-label="Your profile">
            <Avatar initials="NO" color="bg-accent-600" size="md" />
          </button>
        </div>
      </div>
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" aria-hidden="true" />
        <input type="search" className="input pl-9" placeholder="Search chats, people, channels…" aria-label="Global search" />
      </div>
    </header>
  );
}
