import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { useProgressStore } from '@/stores/progressStore';
import { modulePath } from '@/lib/coursePaths';
import type { Module } from '@/types/course';

export function ModuleCard({ courseId, module }: { courseId: string; module: Module }) {
  const getProgressPercent = useProgressStore((s) => s.getProgressPercent);
  const lessonIds = module.lessons.map((l) => l.id);
  const progress = getProgressPercent(courseId, lessonIds);

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
      <Link
        to={modulePath(courseId, module.id)}
        className="glass group block rounded-2xl p-5 transition-shadow hover:shadow-glow"
      >
        <div className="flex items-start justify-between gap-2">
          <Badge tone={module.accent}>Cap. {module.chapter}</Badge>
          <span className="text-sm text-zinc-500">{progress}%</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold tracking-tight group-hover:text-accent-cyan">
          {module.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-zinc-400">{module.description}</p>
        <div className="mt-4 flex items-center justify-between text-sm text-zinc-500">
          <span>{module.lessons.length} lecciones</span>
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent-cyan to-accent-violet transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Link>
    </motion.div>
  );
}
