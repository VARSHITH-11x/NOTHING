import { ThemeProvider } from '@/context/ThemeContext';
import { WorkspaceProvider } from '@/context/WorkspaceContext';
import { BottomNav, SideNav } from '@/components/Navigation';
import { Home } from '@/sections/Home';
import { Messages } from '@/sections/Messages';
import { Requests } from '@/sections/Requests';
import { Profile } from '@/sections/Profile';
import { ProfilePanel } from '@/components/ProfilePanel';
import { Sheet } from '@/components/Sheet';
import { useState } from 'react';
import type { Section } from '@/lib/types';

function Shell() {
  const [section, setSection] = useState<Section>('home');
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      <SideNav section={section} onNavigate={setSection} onOpenProfile={() => setProfileOpen(true)} />
      <main className="flex-1 min-w-0 pb-20 md:pb-0">
        {section === 'home' && <Home onNavigate={setSection} />}
        {section === 'messages' && <Messages />}
        {section === 'requests' && <Requests />}
        {section === 'profile' && <Profile />}
      </main>
      <BottomNav section={section} onNavigate={setSection} />
      <Sheet open={profileOpen} onClose={() => setProfileOpen(false)} title="Account" side="right">
        <ProfilePanel />
      </Sheet>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <WorkspaceProvider>
        <Shell />
      </WorkspaceProvider>
    </ThemeProvider>
  );
}
