import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogIn, LogOut, UserPlus } from 'lucide-react';
import { PageTransition } from '@/components/motion/PageTransition';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAuthStore } from '@/stores/authStore';
import {
  getSupabaseEnvStatus,
  isSupabaseConfigured,
  testSupabaseConnection,
} from '@/lib/supabase';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [message, setMessage] = useState<string | null>(null);
  const [connTest, setConnTest] = useState<string | null>(null);
  const [testingConn, setTestingConn] = useState(false);

  const signIn = useAuthStore((s) => s.signIn);
  const signUp = useAuthStore((s) => s.signUp);
  const signOut = useAuthStore((s) => s.signOut);
  const loading = useAuthStore((s) => s.loading);
  const user = useAuthStore((s) => s.user);
  const envStatus = getSupabaseEnvStatus();

  const formatAuthError = (error: string) => {
    if (/invalid api key/i.test(error)) {
      return (
        'API key rechazada. En Supabase → Settings → API copia Publishable (sb_publishable_...) o anon public. ' +
        `Tipo detectado en .env: «${envStatus.keyType}». Reinicia npm run dev y pulsa «Probar conexión».`
      );
    }
    return error;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!isSupabaseConfigured) {
      setMessage(
        'Supabase no detectado. Ejecuta npm run dev dentro de la carpeta dynalearn y revisa el archivo .env.'
      );
      return;
    }
    const result =
      mode === 'login' ? await signIn(email, password) : await signUp(email, password);
    if (result.error) setMessage(formatAuthError(result.error));
    else if (mode === 'signup') setMessage('Cuenta creada. Si pide confirmación, revisa tu correo.');
  };

  if (user) {
    return (
      <PageTransition>
        <GlassPanel className="mx-auto max-w-md text-center">
          <Badge tone="cyan">Sesión activa</Badge>
          <p className="mt-4 text-zinc-400">Has iniciado sesión como:</p>
          <p className="mt-2 font-medium">{user.email}</p>
          <div className="mt-6 flex flex-col gap-3">
            <Link to="/dashboard">
              <Button variant="primary" className="w-full">
                Ir al dashboard
              </Button>
            </Link>
            <Button variant="secondary" className="w-full" onClick={() => signOut()}>
              <LogOut className="h-4 w-4" />
              Cerrar sesión
            </Button>
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            Para ver de nuevo correo y contraseña, cierra sesión arriba.
          </p>
        </GlassPanel>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-md"
      >
        <GlassPanel>
          <h1 className="text-2xl font-bold tracking-tight">
            {mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
          </h1>
          <p className="mt-1 text-sm text-zinc-400">UAN Learn</p>

          {!envStatus.configured && (
            <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
              <p className="font-semibold">Supabase no cargó bien</p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-amber-200/90">
                <li>URL en .env: {envStatus.hasUrl ? 'sí' : 'no'}</li>
                <li>Clave en .env: {envStatus.hasKey ? 'sí' : 'no'}</li>
                {envStatus.keyType.includes('service_role') && (
                  <li>Usas service_role — cambia a anon o publishable</li>
                )}
                <li>
                  Terminal:{' '}
                  <code className="text-accent-cyan">cd dynalearn</code> luego{' '}
                  <code className="text-accent-cyan">npm run dev</code>
                </li>
              </ul>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="text-xs text-zinc-500">
                Correo electrónico
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-accent-cyan/50"
              />
            </div>
            <div>
              <label htmlFor="password" className="text-xs text-zinc-500">
                Contraseña (mínimo 6 caracteres — la eliges tú)
              </label>
              <input
                id="password"
                type="password"
                required
                minLength={6}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-accent-cyan/50"
              />
            </div>

            {message && <p className="text-sm text-amber-400">{message}</p>}

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
            >
              {mode === 'login' ? (
                <>
                  <LogIn className="h-4 w-4" /> Entrar
                </>
              ) : (
                <>
                  <UserPlus className="h-4 w-4" /> Registrarse
                </>
              )}
            </Button>
          </form>

          <button
            type="button"
            className="mt-4 w-full text-center text-sm text-accent-cyan"
            onClick={() => {
              setMode(mode === 'login' ? 'signup' : 'login');
              setMessage(null);
            }}
          >
            {mode === 'login' ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
          </button>

          <button
            type="button"
            disabled={testingConn}
            className="mt-4 w-full text-center text-xs text-zinc-500 hover:text-zinc-300"
            onClick={async () => {
              setTestingConn(true);
              setConnTest(null);
              const r = await testSupabaseConnection();
              setConnTest(r.message);
              setTestingConn(false);
            }}
          >
            {testingConn ? 'Comprobando…' : 'Probar conexión con Supabase'}
          </button>
          {connTest && (
            <p
              className={`mt-2 text-xs ${connTest.includes('correcta') ? 'text-emerald-400' : 'text-amber-400'}`}
            >
              {connTest}
            </p>
          )}

          <Link to="/dashboard" className="mt-6 block text-center text-xs text-zinc-500 hover:text-zinc-300">
            Continuar sin cuenta (modo invitado)
          </Link>
        </GlassPanel>
      </motion.div>
    </PageTransition>
  );
}
