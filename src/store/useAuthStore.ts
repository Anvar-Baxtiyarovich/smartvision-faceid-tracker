import { create } from 'zustand';
import type { User } from '../types';

export const DEMO_USERS: User[] = [
  { id: 'u-1', username: 'admin', name: 'Alisher Qodirov (Bosh Admin)', role: 'ADMIN', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250' },
  { id: 'u-2', username: 'manager', name: 'Nodira Umarova (HR Menejer)', role: 'MANAGER', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250' },
  { id: 'u-3', username: 'security', name: 'Sardorbek (Xavfsizlik Boshlig\'i)', role: 'SECURITY', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250' }
];

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));

export default useAuthStore;
