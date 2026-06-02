import { Suspense, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Lock } from 'lucide-react';
import { PageTransition } from '@/components/motion/PageTransition';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { LessonTabs, type LessonTab } from '@/features/lesson/components/LessonTabs';
import { TheoryPanel } from '@/features/lesson/components/TheoryPanel';
import { VisualExplainer } from '@/features/lesson/components/VisualExplainer';
import { QuizPanel } from '@/features/quiz/components/QuizPanel';
import { getLessonContent } from '@/content/lessons';
import { getLessonQuizzes } from '@/content/quizzes';
import { getModule, getLesson } from '@/lib/courseData';
import { modulePath } from '@/lib/coursePaths';
import { getSimulation } from '@/simulations/registry';
import { useProgressStore } from '@/stores/progressStore';
import { selectLessonCompleted } from '@/lib/progressSelectors';
import { GuestLoginBanner } from '@/components/GuestLoginBanner';

function LabFallback() {
  return <p className="py-8 text-center text-zinc-500">Cargando laboratorio…</p>;
}

export function LessonPage() {
  const { courseId, moduleId, lessonId } = useParams<{
    courseId: string;
    moduleId: string;
    lessonId: string;
  }>();
  const module = courseId && moduleId ? getModule(courseId, moduleId) : undefined;
  const lesson =
    courseId && moduleId && lessonId ? getLesson(courseId, moduleId, lessonId) : undefined;
  const content = lessonId ? getLessonContent(lessonId) : undefined;
  const quizzes = lessonId ? getLessonQuizzes(lessonId) : [];
  const [tab, setTab] = useState<LessonTab>('theory');

  const completeLesson = useProgressStore((s) => s.completeLesson);
  const setLastLesson = useProgressStore((s) => s.setLastLesson);
  const canCompleteLesson = useProgressStore((s) => s.canCompleteLesson);
  const completed = useProgressStore(
    selectLessonCompleted(courseId ?? '', lessonId ?? '')
  );

  if (!module || !lesson || !lessonId || !courseId) {
    return (
      <PageTransition>
        <p className="text-zinc-400">Lección no encontrada.</p>
        <Link to="/cursos" className="mt-4 inline-block text-accent-cyan">
          Ver cursos
        </Link>
      </PageTransition>
    );
  }

  const Lab = lesson.simulationId ? getSimulation(lesson.simulationId) : null;
  const hasLab = !!Lab;
  const hasQuiz = quizzes.length > 0;
  const canComplete = canCompleteLesson(courseId, lessonId, hasQuiz);

  const handleComplete = () => {
    if (!canComplete) return;
    completeLesson(courseId, lesson.id);
    setLastLesson(courseId, lesson.id);
  };

  return (
    <PageTransition>
      <GuestLoginBanner />
      <Link
        to={modulePath(courseId, module.id)}
        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        {module.title}
      </Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <Badge tone={module.accent}>Cap. {module.chapter}</Badge>
          <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">{lesson.title}</h1>
          <p className="mt-1 text-sm text-zinc-400">{lesson.summary}</p>
        </div>
        <Button
          variant={completed ? 'ghost' : 'secondary'}
          onClick={handleComplete}
          disabled={!canComplete && !completed}
          className="shrink-0"
        >
          {!canComplete && !completed ? (
            <Lock className="h-4 w-4" />
          ) : (
            <CheckCircle2 className="h-4 w-4" />
          )}
          {completed ? 'Completada' : 'Marcar completa'}
        </Button>
      </div>

      {!canComplete && hasQuiz && !completed && (
        <p className="mt-2 text-sm text-amber-400/90">Aprueba el quiz para desbloquear.</p>
      )}

      <div className="mt-6">
        <LessonTabs active={tab} onChange={setTab} hasLab={hasLab} hasQuiz={hasQuiz} />
      </div>

      <div className="mt-6">
        {content && tab === 'theory' && <TheoryPanel content={content} />}
        {content && tab === 'visual' && <VisualExplainer content={content} />}
        {tab === 'quiz' && hasQuiz && (
          <QuizPanel courseId={courseId} lessonId={lessonId} questions={quizzes} />
        )}
        {tab === 'lab' && hasLab && Lab && (
          <div className="-mx-2 md:-mx-4">
            <Suspense fallback={<LabFallback />}>
              <Lab />
            </Suspense>
          </div>
        )}
        {tab === 'lab' && !hasLab && (
          <p className="text-zinc-500">Sin laboratorio en esta lección.</p>
        )}
        {tab === 'theory' && !content && (
          <p className="text-zinc-500">
            Contenido en preparación. Revisa el libro Oppenheim para este tema.
          </p>
        )}
      </div>
    </PageTransition>
  );
}
