import { Link } from 'react-router-dom';
import { Activity, Radio, ChevronRight } from 'lucide-react';
import { PageTransition } from '@/components/motion/PageTransition';
import { StaggerChildren, StaggerItem } from '@/components/motion/StaggerChildren';
import { Badge } from '@/components/ui/Badge';
import { catalog } from '@/lib/courseData';
import { GuestLoginBanner } from '@/components/GuestLoginBanner';
import { coursePath } from '@/lib/coursePaths';
import { useProgressStore } from '@/stores/progressStore';
import { selectCompletedLessons } from '@/lib/progressSelectors';
import { getOverallProgress } from '@/lib/courseData';

const icons = { activity: Activity, radio: Radio };

export function CoursesCatalog() {
  return (
    <PageTransition>
      <Badge tone="cyan">{catalog.platformName}</Badge>
      <h1 className="mt-3 text-2xl font-bold tracking-tight md:text-3xl">Catálogo de cursos</h1>
      <p className="mt-2 max-w-2xl text-zinc-400">{catalog.tagline}</p>

      <div className="mt-6">
        <GuestLoginBanner />
      </div>

      <StaggerChildren>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {catalog.courses.map((entry) => (
            <CourseCatalogCard key={entry.id} entry={entry} />
          ))}
        </div>
      </StaggerChildren>
    </PageTransition>
  );
}

function CourseCatalogCard({
  entry,
}: {
  entry: (typeof catalog.courses)[number];
}) {
  const Icon = icons[entry.icon];
  const completedLessons = useProgressStore(selectCompletedLessons(entry.id));
  const progress = getOverallProgress(entry.id, completedLessons);
  const tone = entry.accent === 'amber' ? 'violet' : entry.accent;

  return (
    <StaggerItem>
      <Link
        to={coursePath(entry.id)}
        className="glass group block rounded-2xl p-6 transition-shadow hover:shadow-glow"
      >
        <div className="flex items-start justify-between gap-3">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              entry.accent === 'amber'
                ? 'bg-amber-500/15 text-amber-400'
                : 'bg-accent-cyan/15 text-accent-cyan'
            }`}
          >
            <Icon className="h-6 w-6" />
          </div>
          <span className="text-sm text-zinc-500">{progress}%</span>
        </div>
        <h2 className="mt-4 text-xl font-semibold tracking-tight group-hover:text-accent-cyan">
          {entry.title}
        </h2>
        <p className="mt-1 text-sm text-zinc-400">{entry.subtitle}</p>
        <p className="mt-2 text-xs text-zinc-500">{entry.author}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-500">
          <Badge tone={tone as 'cyan' | 'violet'}>{entry.moduleCount} módulos</Badge>
          <span>{entry.labCount} labs</span>
        </div>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full transition-all ${
              entry.accent === 'amber'
                ? 'bg-gradient-to-r from-amber-400 to-orange-500'
                : 'bg-gradient-to-r from-accent-cyan to-accent-violet'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-4 flex items-center gap-1 text-sm text-accent-cyan">
          Entrar al curso
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </p>
      </Link>
    </StaggerItem>
  );
}
