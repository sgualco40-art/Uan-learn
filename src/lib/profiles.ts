import { supabase } from '@/lib/supabase';

export type UserRole = 'student' | 'instructor';

export interface UserProfile {
  user_id: string;
  email: string | null;
  full_name: string;
  role: UserRole;
}

export async function ensureUserProfile(userId: string, email?: string | null): Promise<void> {
  if (!supabase) return;
  // No incluir role aquí: un upsert con role='student' borraba el rol instructor en cada login.
  await supabase.from('profiles').upsert(
    { user_id: userId, email: email ?? null },
    { onConflict: 'user_id' }
  );
  await supabase.from('user_progress').upsert({ user_id: userId }, { onConflict: 'user_id' });
}

export async function fetchMyProfile(userId: string): Promise<UserProfile | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('user_id, email, full_name, role')
    .eq('user_id', userId)
    .maybeSingle();
  if (error || !data) return null;
  return data as UserProfile;
}

export async function updateMyProfile(
  userId: string,
  patch: { full_name?: string }
): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Sin conexión' };
  const { error } = await supabase.from('profiles').update(patch).eq('user_id', userId);
  return { error: error?.message ?? null };
}
