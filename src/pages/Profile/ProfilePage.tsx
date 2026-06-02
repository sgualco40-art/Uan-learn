import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageTransition } from '@/components/motion/PageTransition';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressRing } from '@/features/dashboard/components/ProgressRing';
import { useAuthStore } from '@/stores/authStore';
import { useProgressStore } from '@/stores/progressStore';
import { getAllCourses, getCourse, getTotalLessonCount } from '@/lib/courseData';
import { fetchMyProfile, updateMyProfile } from '@/lib/profiles';
import { canAccessInstructorPanel } from '@/lib/instructorApi';

export function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const signOut = useAuthStore((s) => s.signOut);
  const byCourse = useProgressStore((s) => s.byCourse);
  const [fullName, setFullName] = useState('');
  const [isInstructor, setIsInstructor] = useState(false);
  const [saved, setSaved] = useState(false);

  const total = getTotalLessonCount();
  const completedAll = getAllCourses().reduce(
    (sum, c) => sum + (byCourse[c.id]?.completedLessons.length ?? 0),
    0
  );
  const passedAll = getAllCourses().reduce(
    (sum, c) => sum + (byCourse[c.id]?.passedQuizzes.length ?? 0),
    0
  );
  const pct = total ? Math.round((completedAll / total) * 100) : 0;

  useEffect(() => {
    if (!user) return;
    fetchMyProfile(user.id).then((p) => {
      if (p) setFullName(p.full_name);
    });
    canAccessInstructorPanel(user.id).then(setIsInstructor);
  }, [user]);

  if (!user) {
    return (
      <PageTransition>
        <p className="text-zinc-400">No has iniciado sesión.</p>
        <Link to="/login" className="mt-4 inline-block text-accent-cyan">
          Iniciar sesión o registrarse
        </Link>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <Badge tone="cyan">Perfil</Badge>
      <h1 className="mt-2 text-2xl font-bold tracking-tight">Mi cuenta</h1>
      <p className="mt-1 text-sm text-zinc-400">{user.email}</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <GlassPanel className="flex flex-col items-center">
          <ProgressRing percent={pct} />
          <p className="mt-4 text-sm text-zinc-400">
            {completedAll} / {total} lecciones (todos los cursos)
          </p>
          <p className="text-xs text-zinc-500">{passedAll} quizzes aprobados</p>
        </GlassPanel>

        <GlassPanel className="space-y-4">
          <div>
            <label className="text-xs text-zinc-500">Nombre para mostrar</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-accent-cyan/50"
            />
          </div>
          <Button
            variant="secondary"
            onClick={async () => {
              await updateMyProfile(user.id, { full_name: fullName });
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
          >
            {saved ? 'Guardado' : 'Guardar nombre'}
          </Button>
          {isInstructor && (
            <Link to="/docente">
              <Button variant="primary" className="w-full">
                Panel docente
              </Button>
            </Link>
          )}
          <Button variant="ghost" className="w-full" onClick={() => signOut()}>
            Cerrar sesión
          </Button>
        </GlassPanel>
      </div>

      <h2 className="mb-4 mt-10 text-lg font-semibold">Progreso por curso</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {getAllCourses().map((entry) => {
          const course = getCourse(entry.id);
          const cp = byCourse[entry.id];
          const courseTotal =
            course?.modules.reduce((a, m) => a + m.lessons.length, 0) ?? 0;
          const done = cp?.completedLessons.length ?? 0;
          const coursePct = courseTotal ? Math.round((done / courseTotal) * 100) : 0;
          return (
            <GlassPanel key={entry.id}>
              <p className="font-medium">{entry.title}</p>
              <p className="mt-1 text-sm text-zinc-500">
                {done} / {courseTotal} lecciones · {coursePct}%
              </p>
            </GlassPanel>
          );
        })}
      </div>
    </PageTransition>
  );
}
