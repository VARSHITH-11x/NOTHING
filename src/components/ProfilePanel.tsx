import { Check, Copy, Link2, LogOut, Settings, ShieldCheck, Trash2, UserRound } from 'lucide-react';
import { useState } from 'react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { Avatar } from './ui';

export function ProfilePanel() {
  const { profile } = useWorkspace();
  const [copied, setCopied] = useState(false);

  const copyId = async () => {
    if (!profile) return;
    try {
      await navigator.clipboard.writeText(profile.nothing_id);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Avatar initials="NO" color="bg-accent-600" size="lg" online />
        <div className="min-w-0">
          <p className="font-semibold truncate">{profile?.display_name ?? 'Nova'}</p>
          <p className="text-sm text-ink-500 truncate">@{profile?.username ?? 'nova.nothing'}</p>
        </div>
      </div>

      <button onClick={copyId} className="w-full flex items-center justify-between card px-3 py-2.5 text-sm hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors">
        <span className="text-ink-500">NOTHING ID</span>
        <span className="flex items-center gap-2 font-mono text-xs">
          {profile?.nothing_id ?? 'NTH-0000-0000'}
          {copied ? <Check size={14} className="text-success-500" /> : <Copy size={14} className="text-ink-400" />}
        </span>
      </button>

      <div className="card divide-y divider">
        <PanelLink icon={<UserRound size={16} />} label="Edit profile" />
        <PanelLink icon={<ShieldCheck size={16} />} label="Security and devices" />
        <PanelLink icon={<Link2 size={16} />} label="TECHX linking" tag={profile?.techx_linked ? 'Linked' : 'Not linked'} />
        <PanelLink icon={<Settings size={16} />} label="Preferences" />
      </div>

      <div className="card divide-y divider">
        <PanelLink icon={<LogOut size={16} />} label="Log out" />
        <PanelLink icon={<Trash2 size={16} />} label="Delete account" danger />
      </div>

      <p className="text-[11px] text-ink-500 text-center">
        Prototype build - account actions are visual only until the identity backend is connected.
      </p>
    </div>
  );
}

function PanelLink({ icon, label, tag, danger }: { icon: React.ReactNode; label: string; tag?: string; danger?: boolean }) {
  return (
    <button className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-ink-50 dark:hover:bg-ink-800 transition-colors ${danger ? 'text-danger-500' : ''}`}>
      <span className="text-ink-400">{icon}</span>
      <span className="flex-1 text-left">{label}</span>
      {tag && <span className="chip bg-ink-100 dark:bg-ink-800 text-ink-500">{tag}</span>}
    </button>
  );
}
