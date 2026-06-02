import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/$/, '');
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

function parseJwtRole(key: string): string | null {
  try {
    const part = key.split('.')[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const payload = JSON.parse(atob(padded)) as { role?: string };
    return payload.role ?? null;
  } catch {
    return null;
  }
}

/** Clave válida para el navegador: anon (JWT) o publishable (sb_publishable_...) */
export function isValidClientKey(key: string): boolean {
  if (key.startsWith('sb_publishable_')) return true;
  if (!key.startsWith('eyJ')) return false;
  const role = parseJwtRole(key);
  return role !== 'service_role';
}

export const isSupabaseConfigured = Boolean(url && anonKey && isValidClientKey(anonKey));

export function getSupabaseEnvStatus() {
  const role = anonKey?.startsWith('eyJ') ? parseJwtRole(anonKey) : null;
  const keyType = anonKey?.startsWith('sb_publishable_')
    ? 'publishable'
    : role === 'anon'
      ? 'anon'
      : role === 'service_role'
        ? 'service_role (inválida aquí)'
        : anonKey
          ? 'desconocida'
          : 'vacía';
  return {
    hasUrl: Boolean(url),
    hasKey: Boolean(anonKey),
    keyType,
    configured: isSupabaseConfigured,
  };
}

export async function testSupabaseConnection(): Promise<{ ok: boolean; message: string }> {
  if (!url || !anonKey) {
    return { ok: false, message: 'Falta VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env' };
  }
  if (!isValidClientKey(anonKey)) {
    return {
      ok: false,
      message:
        'Clave incorrecta en .env. Usa «anon public» o «publishable» (sb_publishable_...). No uses service_role.',
    };
  }
  if (!url.includes('.supabase.co')) {
    return { ok: false, message: 'La URL debe ser https://TU-PROYECTO.supabase.co (completa, con .co al final).' };
  }
  try {
    const res = await fetch(`${url}/auth/v1/health`, {
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
    });
    if (res.ok) return { ok: true, message: 'Conexión correcta. Ya puedes registrarte.' };
    if (res.status === 401) {
      return {
        ok: false,
        message:
          'API key rechazada por Supabase. En Dashboard → Settings → API copia una clave NUEVA (Publishable o anon public). Si anon está deshabilitada, actívala o usa Publishable.',
      };
    }
    return { ok: false, message: `Supabase respondió: ${res.status}. ¿Proyecto pausado? Revísalo en el Dashboard.` };
  } catch {
    return { ok: false, message: 'Sin conexión. Revisa internet y la URL del proyecto.' };
  }
}

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url!, anonKey!)
  : null;
