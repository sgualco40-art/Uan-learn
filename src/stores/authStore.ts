import { create } from 'zustand';
import type { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { ensureUserProfile } from '@/lib/profiles';

interface AuthState {
  user: User | null;
  session: Session | null;
  loading: boolean;
  initialized: boolean;
  init: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  session: null,
  loading: false,
  initialized: false,

  init: async () => {
    if (!isSupabaseConfigured || !supabase) {
      set({ initialized: true });
      return;
    }

    const { data } = await supabase.auth.getSession();
    const user = data.session?.user ?? null;
    if (user) await ensureUserProfile(user.id, user.email);
    set({
      session: data.session,
      user,
      initialized: true,
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      set({ session, user: session?.user ?? null });
    });
  },

  signIn: async (email, password) => {
    if (!supabase) return { error: 'Supabase no configurado' };
    set({ loading: true });
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    const user = data.user;
    if (user) await ensureUserProfile(user.id, user.email);
    set({
      loading: false,
      user: user ?? null,
      session: data.session,
    });
    return { error: error?.message ?? null };
  },

  signUp: async (email, password) => {
    if (!supabase) return { error: 'Supabase no configurado' };
    set({ loading: true });
    const { data, error } = await supabase.auth.signUp({ email, password });
    const user = data.user;
    if (user) await ensureUserProfile(user.id, user.email);
    set({
      loading: false,
      user: user ?? null,
      session: data.session,
    });
    return { error: error?.message ?? null };
  },

  signOut: async () => {
    if (supabase) await supabase.auth.signOut();
    set({ user: null, session: null });
  },
}));
