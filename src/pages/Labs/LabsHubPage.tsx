import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FlaskConical } from 'lucide-react';
import { PageTransition } from '@/components/motion/PageTransition';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { labsForCourse, type LabCourseTag } from '@/lib/labCatalog';

const filters: { id: LabCourseTag | 'all'; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'dina', label: 'Sistemas dinámicos' },
  { id: 'signals', label: 'Señales' },
];

export function LabsHubPage() {
  const [filter, setFilter] = useState<LabCourseTag | 'all'>('all');
  const labs = labsForCourse(filter);

  return (
    <PageTransition>
      <Badge tone="cyan">Laboratorios</Badge>
      <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
        Simulaciones y gráficas
      </h1>
      <p className="mt-2 max-w-2xl text-zinc-400">
        {labs.length} laboratorios interactivos para DINA (sistemas dinámicos) y Señales (Oppenheim).
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`rounded-xl px-4 py-2 text-sm ${
              filter === f.id ? 'bg-white/15 text-white' : 'bg-white/5 text-zinc-400'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {labs.map((lab) => (
          <Link key={lab.id} to={`/lab/${lab.id}`}>
            <GlassPanel className="h-full transition-colors hover:border-accent-cyan/30">
              <FlaskConical
                className={`h-6 w-6 ${
                  lab.course === 'signals' ? 'text-accent-amber' : 'text-accent-cyan'
                }`}
              />
              <p className="mt-3 font-semibold">{lab.title}</p>
              <p className="mt-1 text-sm text-zinc-400">{lab.description}</p>
              {lab.chapter && (
                <p className="mt-2 text-xs text-zinc-500">{lab.chapter}</p>
              )}
            </GlassPanel>
          </Link>
        ))}
      </div>
    </PageTransition>
  );
}
