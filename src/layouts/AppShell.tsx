import { NavLink, Outlet } from 'react-router-dom';
import { Activity, BookOpen, FlaskConical, Home, LogIn, Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { useAuthStore } from '@/stores/authStore';
import { CertificateToast } from '@/features/certificates/components/CertificateToast';

type NavItem = {
  to: string;
  label: string;
  icon: typeof Home;
  end?: boolean;
};

const navItems: NavItem[] = [
  { to: '/', label: 'Inicio', icon: Home, end: true },
  { to: '/dashboard', label: 'Dashboard', icon: Activity },
  { to: '/cursos', label: 'Cursos', icon: BookOpen },
  { to: '/labs', label: 'Labs', icon: FlaskConical },
];

const guestNavItem: NavItem = { to: '/login', label: 'Cuenta', icon: LogIn };

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const items = user ? [...navItems] : [...navItems.slice(0, 3), guestNavItem];

  return (
    <div className="min-h-dvh bg-[#0a0a0f] bg-grid-radial">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:h-16 md:px-6">
          <NavLink to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan to-accent-violet text-sm font-bold text-zinc-950">
              U
            </div>
            <span className="text-lg font-semibold tracking-tight">
              UAN <span className="text-gradient">Learn</span>
            </span>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex">
            {items.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors',
                    isActive ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white',
                    to === '/login' && !isActive && 'text-accent-cyan'
                  )
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {user ? (
              <>
                <NavLink
                  to="/perfil"
                  className="hidden rounded-lg px-3 py-2 text-sm text-zinc-400 hover:text-white md:inline"
                >
                  Perfil
                </NavLink>
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-400 hover:text-white md:flex"
                >
                  <LogOut className="h-4 w-4" />
                  Salir
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className="hidden items-center gap-2 rounded-lg bg-accent-cyan/15 px-3 py-2 text-sm text-accent-cyan hover:bg-accent-cyan/25 md:flex"
              >
                <LogIn className="h-4 w-4" />
                Cuenta
              </NavLink>
            )}
            <button
              type="button"
              className="rounded-lg p-2 text-zinc-400 md:hidden"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Menú"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-white/5 bg-surface md:hidden"
          >
            <nav className="flex flex-col gap-1 p-3">
              {items.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-4 py-3 text-sm',
                      isActive ? 'bg-white/10 text-white' : 'text-zinc-400',
                      to === '/login' && 'bg-accent-cyan/15 text-accent-cyan'
                    )
                  }
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <CertificateToast />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 md:px-6 md:pb-8 md:pt-8">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#0a0a0f]/90 backdrop-blur-xl md:hidden">
        <div className="flex justify-around py-2">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-0.5 px-2 py-1 text-[10px]',
                  isActive ? 'text-accent-cyan' : to === '/login' ? 'text-accent-cyan/80' : 'text-zinc-500'
                )
              }
            >
              <Icon className="h-5 w-5" />
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}
