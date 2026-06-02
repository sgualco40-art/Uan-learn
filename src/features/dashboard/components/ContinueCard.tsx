import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { coursesPath, lessonPath } from '@/lib/coursePaths';
import type { ContinueTarget } from '@/lib/courseData';

interface ContinueCardProps {
  target: ContinueTarget | null;
}

export function ContinueCard({ target }: ContinueCardProps) {
  if (!target) {
    return (
      <Card className="col-span-full md:col-span-2">
        <p className="text-sm text-zinc-400">Explora el catálogo para comenzar tu ruta de aprendizaje.</p>
        <Link to={coursesPath()} className="mt-4 inline-block">
          <Button variant="primary">Ver cursos</Button>
        </Link>
      </Card>
    );
  }

  const href = lessonPath(target.courseId, target.module.id, target.lesson.id);

  return (
    <Card glow className="col-span-full md:col-span-2">
      <p className="text-xs font-medium uppercase tracking-wider text-accent-cyan">
        Continuar
      </p>
      <h2 className="mt-1 text-xl font-semibold tracking-tight">{target.module.title}</h2>
      <p className="mt-1 text-sm text-zinc-400">{target.lesson.title}</p>
      <Link to={href} className="mt-4 inline-flex">
        <Button variant="primary">
          Reanudar
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
    </Card>
  );
}
