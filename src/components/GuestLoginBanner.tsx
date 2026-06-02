import { Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { isSupabaseConfigured } from '@/lib/supabase';

export function GuestLoginBanner() {
  const user = useAuthStore((s) => s.user);

  if (user) return null;

  if (!isSupabaseConfigured) {
    return (
      <div className="mb-6 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
        Modo invitado: el progreso se guarda solo en este navegador. Para cuentas de estudiantes,
        configura Supabase en <code className="text-accent-cyan">dynalearn/.env</code> (ver{' '}
        <code className="text-accent-cyan">CONFIGURAR-SUPABASE.md</code>).
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-2xl border border-accent-cyan/25 bg-accent-cyan/10 px-4 py-3 sm:flex sm:items-center sm:justify-between sm:gap-4">
      <p className="text-sm text-zinc-200">
        <span className="font-medium text-accent-cyan">Inicia sesión</span> para guardar tu
        progreso en la nube y recuperarlo en otro dispositivo.
      </p>
      <Link
        to="/login"
        className="mt-3 inline-flex items-center gap-2 rounded-xl bg-accent-cyan/20 px-4 py-2 text-sm font-medium text-accent-cyan hover:bg-accent-cyan/30 sm:mt-0 shrink-0"
      >
        <LogIn className="h-4 w-4" />
        Entrar / Registrarse
      </Link>
    </div>
  );
}
