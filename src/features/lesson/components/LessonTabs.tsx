import { motion } from 'framer-motion';
import { BookOpen, CircleHelp, Eye, FlaskConical } from 'lucide-react';
import { cn } from '@/lib/cn';

export type LessonTab = 'theory' | 'visual' | 'quiz' | 'lab';

const tabs: { id: LessonTab; label: string; icon: typeof BookOpen }[] = [
  { id: 'theory', label: 'Teoría', icon: BookOpen },
  { id: 'visual', label: 'Visual', icon: Eye },
  { id: 'quiz', label: 'Quiz', icon: CircleHelp },
  { id: 'lab', label: 'Lab', icon: FlaskConical },
];

export function LessonTabs({
  active,
  onChange,
  hasLab,
  hasQuiz,
}: {
  active: LessonTab;
  onChange: (tab: LessonTab) => void;
  hasLab: boolean;
  hasQuiz: boolean;
}) {
  return (
    <div className="flex gap-1 rounded-xl bg-white/5 p-1 overflow-x-auto">
      {tabs
        .filter((t) => (t.id !== 'lab' || hasLab) && (t.id !== 'quiz' || hasQuiz))
        .map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            className={cn(
              'relative flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-colors',
              active === id ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'
            )}
          >
            {active === id && (
              <motion.div
                layoutId="lesson-tab"
                className="absolute inset-0 rounded-lg bg-white/10"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              <Icon className="h-4 w-4" />
              <span className="hidden sm:inline">{label}</span>
            </span>
          </button>
        ))}
    </div>
  );
}
