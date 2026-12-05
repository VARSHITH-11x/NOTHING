export type Section = 'home' | 'messages' | 'requests' | 'profile';

export interface Contact {
  id: string;
  name: string;
  username: string;
  nothingId: string;
  avatarColor: string;
  initials: string;
}

export interface Conversation {
  id: string;
  type: 'personal' | 'group' | 'channel';
  title: string;
  memberCount: number;
  lastMessage: string;
  lastMessageAt: string;
  unread: number;
  pinned: boolean;
  muted: boolean;
  archived: boolean;
  participants: Contact[];
  messages: ChatMessage[];
}

export interface ChatMessage {
  id: string;
  author: Contact | 'me';
  text: string;
  time: string;
  reactions: { emoji: string; count: number }[];
  replyTo?: { author: string; text: string };
  attachment?: { type: 'image' | 'file' | 'voice'; name: string; meta: string };
}

export interface ConnectionRequest {
  id: string;
  contact: Contact;
  note: string;
  receivedAt: string;
  direction: 'incoming' | 'sent';
}

export interface BlockedUser {
  id: string;
  contact: Contact;
  blockedAt: string;
  reason?: string;
}

export interface ActivityItem {
  id: string;
  kind: 'message' | 'request' | 'group' | 'system';
  text: string;
  time: string;
}

export interface Quote {
  key: string;
  text: string;
  author: string | null; // null = original NOTHING quote
  category: 'Motivation' | 'Life' | 'Success' | 'Knowledge' | 'Creativity' | 'Friendship';
}

export interface Fact {
  key: string;
  text: string;
  category: 'Science' | 'Technology' | 'Nature' | 'History' | 'General Knowledge';
  source: string;
}
