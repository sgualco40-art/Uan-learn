import { Link, useParams } from 'react-router-dom';
import { BookOpen, CheckCircle2, Circle } from 'lucide-react';
import { PageTransition } from '@/components/motion/PageTransition';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { getModule } from '@/lib/courseData';
import { coursePath, lessonPath } from '@/lib/coursePaths';
import { useProgressStore } from '@/stores/progressStore';
import { selectCompletedLessons } from '@/lib/progressSelectors';
import { GuestLoginBanner } from '@/components/GuestLoginBanner';

export function ModulePage() {
  const { courseId, moduleId } = useParams<{ courseId: string; moduleId: string }>();
  const module = courseId && moduleId ? getModule(courseId, moduleId) : undefined;
  const completedLessons = useProgressStore(selectCompletedLessons(courseId ?? ''));
  const setLastLesson = useProgressStore((s) => s.setLastLesson);

  if (!module || !courseId) {
    return (
      <PageTransition>
        <p className="text-zinc-400">Módulo no encontrado.</p>
        <Link to={courseId ? coursePath(courseId) : '/cursos'} className="mt-4 inline-block text-accent-cyan">
          Volver al curso
        </Link>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <GuestLoginBanner />
      <Badge tone={module.accent}>Capítulo {module.chapter}</Badge>
      <h1 className="mt-2 text-2xl font-bold tracking-tight">{module.title}</h1>
      <p className="mt-2 text-zinc-400">{module.description}</p>

      <ul className="mt-8 space-y-3">
        {module.lessons.map((lesson, index) => {
          const done = completedLessons.includes(lesson.id);
          const lessonHref = lessonPath(courseId, module.id, lesson.id);

          return (
            <li key={lesson.id}>
              <Link
                to={lessonHref}
                onClick={() => setLastLesson(courseId, lesson.id)}
                className="glass group flex flex-col gap-3 rounded-2xl p-4 transition-colors hover:bg-white/[0.07] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex gap-3">
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-zinc-600" />
                  )}
                  <div>
                    <p className="text-xs text-zinc-500">
                      Lección {index + 1} · {lesson.durationMin} min
                    </p>
                    <p className="font-medium group-hover:text-accent-cyan">{lesson.title}</p>
                    <p className="mt-1 text-sm text-zinc-400">{lesson.summary}</p>
                  </div>
                </div>
                <Button variant="secondary" className="text-xs shrink-0 pointer-events-none">
                  <BookOpen className="h-4 w-4" />
                  Abrir lección
                </Button>
              </Link>
            </li>
          );
        })}
      </ul>
    </PageTransition>
  );
}
