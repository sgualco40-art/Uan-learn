import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, RefreshCw, Users } from 'lucide-react';
import { PageTransition } from '@/components/motion/PageTransition';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { catalog, getCourse, getTotalLessonCount, DEFAULT_COURSE_ID } from '@/lib/courseData';
import { useAuthStore } from '@/stores/authStore';
import {
  canAccessInstructorPanel,
  exportStudentsCsv,
  fetchAllStudentsProgress,
  type StudentRow,
} from '@/lib/instructorApi';

export function InstructorPage() {
  const user = useAuthStore((s) => s.user);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [rows, setRows] = useState<StudentRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const totalLessons = getTotalLessonCount();
  const course = getCourse(DEFAULT_COURSE_ID);

  const load = async () => {
    if (!user) return;
    setLoading(true);
    const ok = await canAccessInstructorPanel(user.id);
    setAllowed(ok);
    if (!ok) {
      setLoading(false);
      return;
    }
    const { rows: data, error: err } = await fetchAllStudentsProgress();
    setRows(data);
    setError(err);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [user]);

  const avgPct = rows.length
    ? Math.round(rows.reduce((a, r) => a + r.progressPercent, 0) / rows.length)
    : 0;

  const downloadCsv = () => {
    const csv = exportStudentsCsv(rows);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'uanlearn-progreso.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!user) {
    return (
      <PageTransition>
        <p className="text-zinc-400">Inicia sesión para acceder al panel docente.</p>
        <Link to="/login" className="mt-4 inline-block text-accent-cyan">
          Ir a login
        </Link>
      </PageTransition>
    );
  }

  if (allowed === false) {
    return (
      <PageTransition>
        <GlassPanel className="max-w-lg">
          <Badge tone="neutral">Acceso restringido</Badge>
          <h1 className="mt-3 text-xl font-bold">Solo instructores</h1>
          <p className="mt-2 text-sm text-zinc-400">
            Tu cuenta no tiene rol de instructor. En Supabase → SQL Editor ejecuta (por tu ID, más
            fiable que el correo):
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-black/40 p-3 text-xs text-accent-cyan">
            {`update public.profiles\nset role = 'instructor'\nwhere user_id = '${user.id}';`}
          </pre>
          <p className="mt-2 text-xs text-zinc-500">
            Luego recarga esta página (F5). Si ya lo ejecutaste y sigue igual, vuelve a ejecutarlo
            tras actualizar la app.
          </p>
          <Link to="/perfil" className="mt-4 inline-block text-sm text-accent-cyan">
            Volver a mi perfil
          </Link>
        </GlassPanel>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge tone="violet">Docente</Badge>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Panel docente</h1>
          <p className="mt-1 text-sm text-zinc-400">
            {catalog.platformName} · {rows.length} estudiante(s)
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={load}>
            <RefreshCw className="h-4 w-4" />
            Actualizar
          </Button>
          <Button variant="primary" onClick={downloadCsv} disabled={rows.length === 0}>
            <Download className="h-4 w-4" />
            Exportar CSV
          </Button>
        </div>
      </div>

      {error && <p className="mt-4 text-sm text-amber-400">{error}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <GlassPanel>
          <Users className="h-5 w-5 text-accent-cyan" />
          <p className="mt-2 text-xs text-zinc-500">Estudiantes</p>
          <p className="text-3xl font-bold">{loading ? '…' : rows.length}</p>
        </GlassPanel>
        <GlassPanel>
          <p className="text-xs text-zinc-500">Promedio del curso</p>
          <p className="text-3xl font-bold text-accent-violet">{loading ? '…' : `${avgPct}%`}</p>
        </GlassPanel>
        <GlassPanel>
          <p className="text-xs text-zinc-500">Lecciones totales</p>
          <p className="text-3xl font-bold">{totalLessons}</p>
        </GlassPanel>
      </div>

      <GlassPanel className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-zinc-500">
              <th className="pb-3 pr-4">Correo</th>
              <th className="pb-3 pr-4">Nombre</th>
              <th className="pb-3 pr-4">Progreso</th>
              <th className="pb-3 pr-4">Lecciones</th>
              <th className="pb-3">Quizzes</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-zinc-500">
                  Cargando…
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-zinc-500">
                  Aún no hay progreso guardado en la nube.
                </td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={r.user_id} className="border-b border-white/5">
                <td className="py-3 pr-4">{r.email}</td>
                <td className="py-3 pr-4">{r.full_name || '—'}</td>
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full bg-accent-cyan"
                        style={{ width: `${r.progressPercent}%` }}
                      />
                    </div>
                    <span className="font-mono text-xs">{r.progressPercent}%</span>
                  </div>
                </td>
                <td className="py-3 pr-4">{r.completedLessons}</td>
                <td className="py-3">{r.passedQuizzes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassPanel>

      <h2 className="mb-4 mt-10 text-lg font-semibold">Estructura · Sistemas dinámicos</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {course?.modules.map((m) => (
          <GlassPanel key={m.id} className="text-sm">
            <p className="font-medium">
              Cap. {m.chapter} — {m.title}
            </p>
            <p className="text-zinc-500">{m.lessons.length} lecciones</p>
          </GlassPanel>
        ))}
      </div>
    </PageTransition>
  );
}
