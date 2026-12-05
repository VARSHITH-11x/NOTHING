import { MessageCircle, Search, Settings2, UserRound } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { Avatar } from './ui';
import type { Section } from '@/lib/types';

const NAV: { id: Section; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'messages', label: 'Messages' },
  { id: 'requests', label: 'Requests' },
  { id: 'profile', label: 'Profile' },
];

function NavIcon({ id, active }: { id: Section; active: boolean }) {
  const cls = active ? 'text-accent-500' : 'text-ink-400 group-hover:text-ink-600 dark:group-hover:text-ink-200';
  const size = 20;
  switch (id) {
    case 'home':
      return <UserRound size={size} className={cls} />;
    case 'messages':
      return <MessageCircle size={size} className={cls} />;
    case 'requests':
      return <Search size={size} className={cls} />;
    case 'profile':
      return <Settings2 size={size} className={cls} />;
  }
}

export function SideNav({
  section,
  onNavigate,
  onOpenProfile,
}: {
  section: Section;
  onNavigate: (s: Section) => void;
  onOpenProfile: () => void;
}) {
  const { profile } = useWorkspace();

  return (
    <aside
      className="hidden md:flex flex-col justify-between w-60 shrink-0 border-r divider bg-white dark:bg-ink-900 h-screen sticky top-0"
      aria-label="Main navigation"
    >
      <div>
        <div className="flex items-center gap-2.5 px-5 h-16">
          <div className="h-8 w-8 rounded-lg bg-ink-900 dark:bg-white flex items-center justify-center">
            <span className="text-white dark:text-ink-900 font-bold text-sm">N</span>
          </div>
          <span className="font-semibold tracking-tight">NOTHING</span>
        </div>
        <nav className="px-3 mt-4 space-y-1" aria-label="Sections">
          {NAV.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`group flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-accent-500/10 text-accent-600 dark:text-accent-400'
                    : 'text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800'
                }`}
              >
                <NavIcon id={item.id} active={active} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4">
        <button
          onClick={onOpenProfile}
          className="flex items-center gap-3 w-full rounded-lg px-2 py-2 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors text-left"
        >
          <Avatar initials="NO" color="bg-accent-600" size="sm" online />
          <div className="min-w-0">
            <p className="text-sm font-medium truncate">{profile?.display_name ?? 'Nova'}</p>
            <p className="text-xs text-ink-500 truncate">@{profile?.username ?? 'nova.nothing'}</p>
          </div>
        </button>
      </div>
    </aside>
  );
}

export function BottomNav({ section, onNavigate }: { section: Section; onNavigate: (s: Section) => void }) {
  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-ink-900/95 backdrop-blur border-t divider pb-[env(safe-area-inset-bottom)]"
      aria-label="Main navigation"
    >
      <div className="grid grid-cols-4 h-16">
        {NAV.map((item) => {
          const active = section === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className="flex flex-col items-center justify-center gap-0.5"
            >
              <span className={`flex flex-col items-center ${active ? 'text-accent-500' : 'text-ink-400'}`}>
                <NavIcon id={item.id} active={active} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
