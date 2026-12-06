import { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  AtSign, BadgeCheck, ChevronRight, Copy, Fingerprint, KeyRound, Link2,
  Laptop, Lock, Palette, ShieldCheck, Trash2, UserRound,
} from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { useTheme } from '@/context/ThemeContext';
import { supabase, type AppUserProfile } from '@/lib/supabase';
import { Avatar, Toggle } from '@/components/ui';
import { Sheet } from '@/components/Sheet';
import { Spinner, ErrorState } from '@/components/States';

type Panel = 'edit' | 'privacy' | 'security' | 'recovery' | 'theme' | 'danger';

export function Profile() {
  const { loading, error, profile, setProfile } = useWorkspace();
  const { theme, setTheme } = useTheme();
  const [panel, setPanel] = useState<Panel | null>(null);
  const [copied, setCopied] = useState(false);
  const [techxOpen, setTechxOpen] = useState(false);
  const [techxState, setTechxState] = useState(profile?.techx_linked ?? false);

  const devices = useMemo(
    () => [
      { name: 'This browser', meta: 'Active now', current: true },
      { name: 'Desktop app', meta: 'Last active 2 days ago', current: false },
    ],
    [],
  );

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

  const toggleTechx = async () => {
    const next = !techxState;
    setTechxState(next);
    if (profile) {
      setProfile({ ...profile, techx_linked: next });
      await supabase.from('app_user').update({ techx_linked: next }).eq('id', profile.id);
    }
  };

  if (loading) return <Spinner label="Loading your profile" />;
  if (error || !profile) return <ErrorState message={error ?? 'Profile not found.'} />;

  const name = profile.display_name;

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-8 space-y-6">
      <section className="card p-6 flex flex-col sm:flex-row items-center gap-5" aria-label="Your identity">
        <Avatar initials={name.slice(0, 2).toUpperCase()} color="bg-accent-600" size="xl" online />
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <h1 className="text-xl font-semibold flex items-center justify-center sm:justify-start gap-1.5">
            {name}
            <BadgeCheck size={17} className="text-accent-500" aria-label="Verified NOTHING account" />
          </h1>
          <p className="text-sm text-ink-500 flex items-center justify-center sm:justify-start gap-1">
            <AtSign size={13} /> {profile.username}
          </p>
          <p className="text-sm text-ink-600 dark:text-ink-300 mt-2">
            {profile.bio || 'No bio yet - introduce yourself without giving anything away.'}
          </p>
        </div>
        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="card p-3">
            <QRCodeSVG value={`https://nothing.app/connect/${profile.nothing_id}`} size={96} bgColor="transparent" fgColor="currentColor" className="text-ink-900 dark:text-ink-100" />
          </div>
          <p className="text-[11px] text-ink-500">Scan to connect</p>
        </div>
      </section>

      <button onClick={copyId} className="card w-full px-4 py-3 flex items-center justify-between hover:bg-ink-50 dark:hover:bg-ink-800/60 transition-colors" aria-label="Copy your NOTHING ID">
        <span className="text-sm text-ink-500">Your NOTHING ID</span>
        <span className="flex items-center gap-2 font-mono text-sm">
          {profile.nothing_id}
          <Copy size={14} className={copied ? 'text-success-500' : 'text-ink-400'} />
        </span>
      </button>

      <section className="card p-4 flex items-center gap-3" aria-label="TECHX linking">
        <div className="h-10 w-10 rounded-lg bg-accent-500/10 flex items-center justify-center shrink-0">
          <Link2 size={18} className="text-accent-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium">TECHX account</p>
          <p className="text-xs text-ink-500">
            {techxState ? 'Linked - sign in to TECHX products with this identity.' : 'Not linked. Connect TECHX to use NOTHING across the ecosystem.'}
          </p>
        </div>
        <button onClick={() => setTechxOpen(true)} className="btn-secondary text-xs shrink-0">
          {techxState ? 'Manage' : 'Link'}
        </button>
      </section>

      <div className="card divide-y divider" aria-label="Account settings">
        <Row icon={<UserRound size={16} />} label="Edit profile" hint="Name, bio, photo" onClick={() => setPanel('edit')} />
        <Row icon={<Lock size={16} />} label="Privacy" hint="Who can find and contact you" onClick={() => setPanel('privacy')} />
        <Row icon={<ShieldCheck size={16} />} label="Security and devices" hint="Passkeys and active sessions" onClick={() => setPanel('security')} />
        <Row icon={<KeyRound size={16} />} label="Recovery" hint="Recovery codes for account access" onClick={() => setPanel('recovery')} />
        <Row icon={<Palette size={16} />} label="Theme" hint={theme === 'system' ? 'Follows your system' : theme === 'dark' ? 'Dark' : 'Light'} onClick={() => setPanel('theme')} />
      </div>

      <div className="card divide-y divider" aria-label="Session and account">
        <Row icon={<Fingerprint size={16} />} label="Log out" onClick={() => setPanel('recovery')} />
        <Row icon={<Trash2 size={16} />} label="Delete account" danger onClick={() => setPanel('danger')} />
      </div>

      <EditProfilePanel profile={profile} open={panel === 'edit'} onClose={() => setPanel(null)} />

      <SettingsSheet title="Privacy" open={panel === 'privacy'} onClose={() => setPanel(null)}>
        <div className="space-y-4">
          <SettingToggle icon={<UserRound size={16} />} label="Discoverable by username" desc="People can find you by your NOTHING username." defaultOn />
          <SettingToggle icon={<AtSign size={16} />} label="Discoverable by NOTHING ID" desc="People can find you by your exact ID." defaultOn />
          <SettingToggle icon={<BellIcon />} label="Read receipts" desc="Show others when you have read their messages." />
          <p className="text-[11px] text-ink-500">
            NOTHING never asks for your phone number. Email is optional and only used for account recovery if you add one.
          </p>
        </div>
      </SettingsSheet>

      <SettingsSheet title="Security and devices" open={panel === 'security'} onClose={() => setPanel(null)}>
        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-lg border divider px-3 py-2.5">
            <Fingerprint size={16} className="text-accent-500 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium">Passkey on this device</p>
              <p className="text-xs text-ink-500">Registered 5 Dec 2026</p>
            </div>
            <span className="chip bg-success-500/10 text-success-600 dark:text-success-500">Active</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-ink-500 uppercase tracking-wide mb-2">Active devices</p>
            <ul className="space-y-1.5">
              {devices.map((d) => (
                <li key={d.name} className="flex items-center gap-3 rounded-lg border divider px-3 py-2.5">
                  <Laptop size={16} className="text-ink-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{d.name}</p>
                    <p className="text-xs text-ink-500">{d.meta}</p>
                  </div>
                  {d.current ? (
                    <span className="chip bg-accent-500/10 text-accent-600 dark:text-accent-400 shrink-0">This device</span>
                  ) : (
                    <button className="btn-secondary text-xs shrink-0">Sign out</button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SettingsSheet>

      <SettingsSheet title="Recovery" open={panel === 'recovery'} onClose={() => setPanel(null)}>
        <div className="space-y-3">
          <p className="text-sm text-ink-600 dark:text-ink-300">
            Recovery codes let you regain access if you lose your devices. Each code works once.
          </p>
          <div className="grid grid-cols-2 gap-2 font-mono text-xs">
            {['4K7P-Q2MX', 'B9TD-3ZLR', 'W6HN-81FS', 'M2XV-77QK'].map((c) => (
              <span key={c} className="rounded-lg border divider px-3 py-2 text-center">{c}</span>
            ))}
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary text-xs flex-1">Regenerate codes</button>
            <button className="btn-secondary text-xs flex-1">Download codes</button>
          </div>
          <p className="text-[11px] text-ink-500">Prototype note: codes shown here are placeholders, not real recovery codes.</p>
        </div>
      </SettingsSheet>

      <SettingsSheet title="Theme" open={panel === 'theme'} onClose={() => setPanel(null)}>
        <div className="grid grid-cols-3 gap-2">
          {(['dark', 'light', 'system'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              aria-pressed={theme === t}
              className={`rounded-lg border py-3 text-sm capitalize transition-colors ${
                theme === t
                  ? 'border-accent-500 bg-accent-500/10 text-accent-600 dark:text-accent-400'
                  : 'divider hover:bg-ink-100 dark:hover:bg-ink-800'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </SettingsSheet>

      <SettingsSheet title="Delete account" open={panel === 'danger'} onClose={() => setPanel(null)}>
        <div className="space-y-4 text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-full bg-danger-500/10 flex items-center justify-center">
            <Trash2 size={20} className="text-danger-500" />
          </div>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            Deleting your NOTHING account removes your profile, conversations and requests. This cannot be undone.
          </p>
          <div className="flex gap-2 w-full">
            <button className="btn-secondary flex-1 text-sm" onClick={() => setPanel(null)}>Keep account</button>
            <button className="btn-danger flex-1 text-sm">Delete permanently</button>
          </div>
        </div>
      </SettingsSheet>

      <Sheet open={techxOpen} onClose={() => setTechxOpen(false)} title="TECHX account linking">
        <div className="space-y-4 text-center flex flex-col items-center">
          <div className="h-12 w-12 rounded-full bg-accent-500/10 flex items-center justify-center">
            <Link2 size={20} className="text-accent-500" />
          </div>
          <p className="text-sm text-ink-600 dark:text-ink-300">
            NOTHING is part of the TECHX ecosystem. Linking lets you use the same identity across TECHX products.
          </p>
          <div className="w-full rounded-lg border divider p-4">
            <p className="text-xs font-semibold text-ink-500 uppercase tracking-wide">Integration boundary</p>
            <p className="text-xs text-ink-500 mt-1.5">
              The TECHX identity provider is not configured in this build yet. This screen is a labelled placeholder - no credentials are requested or stored.
            </p>
          </div>
          <div className="flex gap-2 w-full">
            <button className="btn-secondary flex-1 text-sm" onClick={() => setTechxOpen(false)}>Not now</button>
            <button
              className="btn-primary flex-1 text-sm"
              onClick={async () => {
                await toggleTechx();
                setTechxOpen(false);
              }}
            >
              {techxState ? 'Unlink account' : 'Mark as linked'}
            </button>
          </div>
          <p className="text-[11px] text-ink-500">In this prototype, "Mark as linked" only updates the linking status shown on your profile.</p>
        </div>
      </Sheet>
    </div>
  );
}

function EditProfilePanel({
  profile,
  open,
  onClose,
}: {
  profile: AppUserProfile;
  open: boolean;
  onClose: () => void;
}) {
  const { setProfile } = useWorkspace();
  const [name, setName] = useState(profile.display_name);
  const [bio, setBio] = useState(profile.bio);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  const save = async () => {
    setSaving(true);
    const { error } = await supabase.from('app_user').update({ display_name: name.trim() || profile.display_name, bio: bio.trim() }).eq('id', profile.id);
    setSaving(false);
    if (!error) {
      setProfile({ ...profile, display_name: name.trim() || profile.display_name, bio: bio.trim() });
      setSavedMsg(true);
      setTimeout(onClose, 700);
    }
  };

  return (
    <Sheet open={open} onClose={onClose} title="Edit profile">
      <div className="space-y-4">
        <div className="flex justify-center">
          <Avatar initials={profile.display_name.slice(0, 2).toUpperCase()} color="bg-accent-600" size="xl" />
        </div>
        <label className="block">
          <span className="text-xs font-medium text-ink-500">Display name</span>
          <input className="input mt-1" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-ink-500">Username (fixed)</span>
          <input className="input mt-1 opacity-60" value={profile.username} readOnly />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-ink-500">Bio</span>
          <textarea className="input mt-1 min-h-20 resize-none" value={bio} onChange={(e) => setBio(e.target.value)} maxLength={140} placeholder="A short, private-friendly introduction…" />
          <span className="text-[11px] text-ink-400">{bio.length}/140</span>
        </label>
        <button className="btn-primary w-full text-sm" onClick={save} disabled={saving}>
          {savedMsg ? 'Saved' : saving ? 'Saving…' : 'Save changes'}
        </button>
      </div>
    </Sheet>
  );
}

function SettingsSheet({
  title,
  open,
  onClose,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <Sheet open={open} onClose={onClose} title={title} widthClass="max-w-md">
      {children}
    </Sheet>
  );
}

function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function Row({
  icon,
  label,
  hint,
  onClick,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  hint?: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-ink-50 dark:hover:bg-ink-800/60 transition-colors ${danger ? 'text-danger-500' : ''}`}
    >
      <span className={danger ? 'text-danger-500' : 'text-ink-400'}>{icon}</span>
      <span className="flex-1 min-w-0">
        <span className="block text-sm font-medium">{label}</span>
        {hint && <span className="block text-xs text-ink-500">{hint}</span>}
      </span>
      <ChevronRight size={16} className="text-ink-400 shrink-0" />
    </button>
  );
}

function SettingToggle({
  icon,
  label,
  desc,
  defaultOn,
}: {
  icon: React.ReactNode;
  label: string;
  desc: string;
  defaultOn?: boolean;
}) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <div className="flex items-center gap-3">
      <span className="text-ink-400">{icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-ink-500">{desc}</p>
      </div>
      <Toggle checked={on} onChange={setOn} label={label} />
    </div>
  );
}
