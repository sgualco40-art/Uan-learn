import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, FlaskConical } from 'lucide-react';
import { PageTransition } from '@/components/motion/PageTransition';
import { StaggerChildren, StaggerItem } from '@/components/motion/StaggerChildren';
import { Card } from '@/components/ui/Card';
import { ProgressRing } from '@/features/dashboard/components/ProgressRing';
import { ContinueCard } from '@/features/dashboard/components/ContinueCard';
import { CertificateCard } from '@/features/certificates/components/CertificateCard';
import { GuestLoginBanner } from '@/components/GuestLoginBanner';
import {
  catalog,
  getAllCourses,
  getContinueTarget,
  getCourse,
  getOverallProgress,
  isCertificateEarned,
  DEFAULT_COURSE_ID,
} from '@/lib/courseData';
import { coursePath, coursesPath } from '@/lib/coursePaths';
import { getBlockProgressPercent } from '@/lib/blockProgress';
import { useProgressStore } from '@/stores/progressStore';
import { selectCompletedLessons, selectEarnedCertificates } from '@/lib/progressSelectors';

export function Dashboard() {
  const byCourse = useProgressStore((s) => s.byCourse);
  const primaryCompleted = useProgressStore(selectCompletedLessons(DEFAULT_COURSE_ID));
  const primaryEarned = useProgressStore(selectEarnedCertificates(DEFAULT_COURSE_ID));

  const primaryProgress = {
    completedLessons: primaryCompleted,
    passedQuizzes: byCourse[DEFAULT_COURSE_ID]?.passedQuizzes ?? [],
    lastLessonId: byCourse[DEFAULT_COURSE_ID]?.lastLessonId ?? null,
    earnedCertificates: primaryEarned,
  };

  const continueTarget = getContinueTarget(DEFAULT_COURSE_ID, primaryProgress);
  const progress = getOverallProgress(DEFAULT_COURSE_ID, primaryCompleted);

  const courses = getAllCourses();
  const totalLessonsAll = courses.reduce((sum, c) => {
    const course = getCourse(c.id);
    return sum + (course?.modules.reduce((a, m) => a + m.lessons.length, 0) ?? 0);
  }, 0);

  const completedAll = courses.reduce(
    (sum, c) => sum + (byCourse[c.id]?.completedLessons.length ?? 0),
    0
  );

  const overallAll =
    totalLessonsAll > 0 ? Math.round((completedAll / totalLessonsAll) * 100) : 0;

  useEffect(() => {
    for (const c of courses) {
      useProgressStore.getState().syncEarnedCertificates(c.id);
    }
  }, []);

  return (
    <PageTransition>
      <GuestLoginBanner />
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Dashboard</h1>
        <p className="mt-1 text-zinc-400">{catalog.platformName} · {catalog.tagline}</p>
      </div>

      <StaggerChildren>
        <div className="grid gap-4 md:grid-cols-3">
          <StaggerItem>
            <ContinueCard target={continueTarget} />
          </StaggerItem>
          <StaggerItem>
            <Card className="flex flex-col items-center justify-center">
              <ProgressRing percent={overallAll} />
              <p className="mt-2 text-xs text-zinc-500">Progreso global</p>
            </Card>
          </StaggerItem>
          <StaggerItem>
            <Card>
              <p className="text-xs uppercase tracking-wider text-zinc-500">Resumen</p>
              <p className="mt-2 text-3xl font-bold">{courses.length}</p>
              <p className="text-sm text-zinc-400">cursos disponibles</p>
              <p className="mt-4 text-3xl font-bold">{completedAll}</p>
              <p className="text-sm text-zinc-400">lecciones completadas</p>
            </Card>
          </StaggerItem>
        </div>

        <StaggerItem>
          <h2 className="mb-4 mt-10 text-lg font-semibold">Mis cursos</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {courses.map((entry) => {
              const course = getCourse(entry.id);
              if (!course) return null;
              const completed = byCourse[entry.id]?.completedLessons ?? [];
              const pct = getOverallProgress(entry.id, completed);
              return (
                <Link
                  key={entry.id}
                  to={coursePath(entry.id)}
                  className="glass rounded-2xl p-5 transition-shadow hover:shadow-glow"
                >
                  <p className="text-lg font-semibold">{entry.title}</p>
                  <p className="mt-1 text-sm text-zinc-400">{entry.subtitle}</p>
                  <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent-cyan to-accent-violet"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-zinc-500">{pct}% completado</p>
                </Link>
              );
            })}
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={coursesPath()}
              className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm hover:bg-white/10"
            >
              <BookOpen className="h-4 w-4 text-accent-cyan" />
              Catálogo de cursos
            </Link>
            <Link
              to={coursePath(DEFAULT_COURSE_ID)}
              className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm hover:bg-white/10"
            >
              <BookOpen className="h-4 w-4 text-accent-violet" />
              Sistemas dinámicos ({progress}%)
            </Link>
            <Link
              to="/labs"
              className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm hover:bg-white/10"
            >
              <FlaskConical className="h-4 w-4 text-accent-cyan" />
              Todos los laboratorios
            </Link>
            <Link
              to="/docente"
              className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-sm hover:bg-white/10"
            >
              Panel docente
            </Link>
          </div>
        </StaggerItem>

        <StaggerItem>
          <h2 className="mb-4 mt-10 text-lg font-semibold">
            Certificados · Sistemas dinámicos
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            {getCourse(DEFAULT_COURSE_ID)?.blocks.map((block) => {
              const earned = isCertificateEarned(primaryEarned, DEFAULT_COURSE_ID, block.id);
              const pct = getBlockProgressPercent(
                DEFAULT_COURSE_ID,
                block.id,
                primaryCompleted
              );
              return (
                <div key={block.id}>
                  <CertificateCard
                    courseId={DEFAULT_COURSE_ID}
                    block={block}
                    earned={earned}
                  />
                  {!earned && (
                    <p className="mt-1 px-1 text-xs text-zinc-500">Progreso del bloque: {pct}%</p>
                  )}
                </div>
              );
            })}
          </div>
        </StaggerItem>
      </StaggerChildren>
    </PageTransition>
  );
}
