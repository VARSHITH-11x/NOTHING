/**
 * Static demo content for the design preview only.
 * This is NOT production data - it stands in for the future backend integration.
 */
import type { ActivityItem, BlockedUser, ConnectionRequest, Contact, Conversation, Fact, Quote } from './types';

export const me: Contact = {
  id: 'me',
  name: 'Nova',
  username: 'nova.nothing',
  nothingId: 'NTH-8Q3K-92XF',
  avatarColor: 'bg-accent-600',
  initials: 'NO',
};

export const contacts: Contact[] = [
  { id: 'c1', name: 'Milo Berg', username: 'milo.nth', nothingId: 'NTH-4A2D-77KQ', avatarColor: 'bg-emerald-600', initials: 'MB' },
  { id: 'c2', name: 'Juna Park', username: 'juna.nth', nothingId: 'NTH-9T3M-21BC', avatarColor: 'bg-rose-600', initials: 'JP' },
  { id: 'c3', name: 'Design Guild', username: 'design-guild', nothingId: 'GRP-51HZ-08VW', avatarColor: 'bg-amber-600', initials: 'DG' },
  { id: 'c4', name: 'Aiko Tanaka', username: 'aiko.nth', nothingId: 'NTH-6Y8R-45LN', avatarColor: 'bg-sky-600', initials: 'AT' },
  { id: 'c5', name: 'Field Notes', username: 'field-notes', nothingId: 'CHN-33PL-66TD', avatarColor: 'bg-violet-600', initials: 'FN' },
  { id: 'c6', name: 'Omar Haddad', username: 'omar.nth', nothingId: 'NTH-2W5S-88JH', avatarColor: 'bg-teal-600', initials: 'OH' },
];

export const conversations: Conversation[] = [
  {
    id: 'cv1', type: 'personal', title: 'Milo Berg', memberCount: 2,
    lastMessage: 'The passkey flow looks solid now', lastMessageAt: '09:42', unread: 2,
    pinned: true, muted: false, archived: false,
    participants: [contacts[0]],
    messages: [
      { id: 'm1', author: contacts[0], text: 'Morning! Did you get a chance to look at the spec?', time: '09:12', reactions: [] },
      { id: 'm2', author: 'me', text: 'Yes - mostly good. One question on the recovery codes.', time: '09:30', reactions: [{ emoji: '👍', count: 1 }] },
      { id: 'm3', author: contacts[0], text: 'The passkey flow looks solid now', time: '09:42', reactions: [] },
    ],
  },
  {
    id: 'cv2', type: 'group', title: 'Design Guild', memberCount: 12,
    lastMessage: 'Rhea: voting closes at noon on the icon set', lastMessageAt: '09:05', unread: 0,
    pinned: true, muted: false, archived: false,
    participants: [contacts[2]],
    messages: [
      { id: 'm4', author: contacts[2], text: 'Welcome the new members joining this week.', time: 'Yesterday', reactions: [{ emoji: '👋', count: 5 }] },
      { id: 'm5', author: contacts[2], text: 'Rhea: voting closes at noon on the icon set', time: '09:05', reactions: [] },
    ],
  },
  {
    id: 'cv3', type: 'personal', title: 'Juna Park', memberCount: 2,
    lastMessage: 'Voice message · 0:34', lastMessageAt: 'Yesterday', unread: 1,
    pinned: false, muted: false, archived: false,
    participants: [contacts[1]],
    messages: [
      { id: 'm6', author: contacts[1], text: 'Sending over the recording now', time: 'Yesterday', reactions: [] },
      { id: 'm7', author: contacts[1], text: 'Voice message · 0:34', time: 'Yesterday', reactions: [], attachment: { type: 'voice', name: 'Voice message', meta: '0:34' } },
    ],
  },
  {
    id: 'cv4', type: 'channel', title: 'Field Notes', memberCount: 843,
    lastMessage: 'Issue #42: quiet software', lastMessageAt: 'Yesterday', unread: 14,
    pinned: false, muted: true, archived: false,
    participants: [contacts[4]],
    messages: [
      { id: 'm8', author: contacts[4], text: 'Issue #42: quiet software', time: 'Yesterday', reactions: [{ emoji: '🔖', count: 21 }] },
    ],
  },
  {
    id: 'cv5', type: 'personal', title: 'Aiko Tanaka', memberCount: 2,
    lastMessage: 'Thanks, that worked!', lastMessageAt: 'Tuesday', unread: 0,
    pinned: false, muted: false, archived: false,
    participants: [contacts[3]],
    messages: [
      { id: 'm9', author: contacts[3], text: 'Thanks, that worked!', time: 'Tuesday', reactions: [] },
    ],
  },
  {
    id: 'cv6', type: 'personal', title: 'Omar Haddad', memberCount: 2,
    lastMessage: 'Photo', lastMessageAt: 'Monday', unread: 0,
    pinned: false, muted: false, archived: false,
    participants: [contacts[5]],
    messages: [
      { id: 'm10', author: contacts[5], text: 'Photo', time: 'Monday', reactions: [], attachment: { type: 'image', name: 'trail-map.jpg', meta: '1.2 MB' } },
    ],
  },
  {
    id: 'cv7', type: 'personal', title: 'Milo Berg', memberCount: 2,
    lastMessage: 'Archived chat - old workspace notes', lastMessageAt: 'Nov 12', unread: 0,
    pinned: false, muted: false, archived: true,
    participants: [contacts[0]],
    messages: [
      { id: 'm11', author: contacts[0], text: 'Archived chat - old workspace notes', time: 'Nov 12', reactions: [] },
    ],
  },
];

export const connectionRequests: ConnectionRequest[] = [
  { id: 'r1', contact: contacts[5], note: 'Met at the design meetup - great to connect.', receivedAt: '2h ago', direction: 'incoming' },
  { id: 'r2', contact: contacts[3], note: 'Loved your notes on quiet software.', receivedAt: 'Yesterday', direction: 'incoming' },
  { id: 'r3', contact: { ...contacts[1], id: 'c7', name: 'Priya Nair', username: 'priya.nth', nothingId: 'NTH-7U1X-33QA', avatarColor: 'bg-indigo-600', initials: 'PN' }, note: '', receivedAt: 'Sent 3d ago', direction: 'sent' },
];

export const blockedUsers: BlockedUser[] = [
  { id: 'b1', contact: { ...contacts[1], id: 'c8', name: 'Unknown relay', username: 'relay-8804', nothingId: 'NTH-0B0B-0B0B', avatarColor: 'bg-ink-500', initials: 'UR' }, blockedAt: 'Nov 28', reason: 'Spam' },
];

export const recentActivity: ActivityItem[] = [
  { id: 'a1', kind: 'message', text: 'Milo Berg replied in a pinned chat', time: '09:42' },
  { id: 'a2', kind: 'request', text: 'Omar Haddad sent a connection request', time: '08:15' },
  { id: 'a3', kind: 'group', text: 'You were added to Design Guild', time: 'Yesterday' },
  { id: 'a4', kind: 'system', text: 'New passkey registered on this device', time: 'Tuesday' },
];
