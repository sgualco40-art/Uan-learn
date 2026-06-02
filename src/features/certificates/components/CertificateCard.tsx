import { Link } from 'react-router-dom';
import { Award } from 'lucide-react';
import type { CourseBlock } from '@/types/course';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { certificatePath } from '@/lib/coursePaths';

export function CertificateCard({
  courseId,
  block,
  earned,
}: {
  courseId: string;
  block: CourseBlock;
  earned: boolean;
}) {
  return (
    <GlassPanel className={earned ? 'border-accent-cyan/30' : 'opacity-70'}>
      <div className="flex items-start gap-3">
        <Award
          className={`h-8 w-8 shrink-0 ${earned ? 'text-accent-cyan' : 'text-zinc-600'}`}
        />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{block.title}</p>
          <p className="mt-1 text-xs text-zinc-500">{block.description}</p>
          {earned ? (
            <Link to={certificatePath(courseId, block.id)} className="mt-3 inline-block">
              <Button variant="secondary" className="text-xs">
                Ver certificado
              </Button>
            </Link>
          ) : (
            <p className="mt-2 text-xs text-zinc-500">Completa todas las lecciones del bloque</p>
          )}
        </div>
      </div>
    </GlassPanel>
  );
}
