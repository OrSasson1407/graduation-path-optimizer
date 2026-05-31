import { create } from 'zustand';
import { User } from '@supabase/supabase-js';

interface AuthState {
  user: User | null;
  role: 'student' | 'advisor' | 'admin' | null;
  setUser: (user: User | null) => void;
  setRole: (role: 'student' | 'advisor' | 'admin') => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: null,
  setUser: (user) => set({ user }),
  setRole: (role) => set({ role }),
}));
