import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageTransition } from '@/components/motion/PageTransition';
import { ModuleCard } from '@/features/courses/components/ModuleCard';
import { getCourse, getCatalogEntry } from '@/lib/courseData';
import { coursesPath } from '@/lib/coursePaths';
import { Badge } from '@/components/ui/Badge';
import { GuestLoginBanner } from '@/components/GuestLoginBanner';

export function CourseOverview() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? getCourse(courseId) : undefined;
  const entry = courseId ? getCatalogEntry(courseId) : undefined;

  if (!course || !courseId) {
    return (
      <PageTransition>
        <p className="text-zinc-400">Curso no encontrado.</p>
        <Link to={coursesPath()} className="mt-4 inline-block text-accent-cyan">
          Ver catálogo
        </Link>
      </PageTransition>
    );
  }

  const badgeTone = entry?.accent === 'amber' ? 'violet' : (entry?.accent ?? 'cyan');

  return (
    <PageTransition>
      <GuestLoginBanner />
      <Link
        to={coursesPath()}
        className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Todos los cursos
      </Link>
      <Badge tone={badgeTone as 'cyan' | 'violet'} className="mt-4">
        {course.author}
      </Badge>
      <h1 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">{course.title}</h1>
      <p className="mt-2 max-w-2xl text-zinc-400">{course.subtitle}</p>

      {course.blocks.map((block) => (
        <section key={block.id} className="mt-10">
          <h2 className="text-lg font-semibold">{block.title}</h2>
          <p className="mt-1 text-sm text-zinc-400">{block.description}</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {block.moduleIds.map((id) => {
              const mod = course.modules.find((m) => m.id === id);
              return mod ? <ModuleCard key={mod.id} courseId={courseId} module={mod} /> : null;
            })}
          </div>
        </section>
      ))}
    </PageTransition>
  );
}
