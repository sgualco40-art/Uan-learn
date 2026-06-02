import type { LessonContent } from '@/types/lessonContent';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { LessonVisualCanvas } from '@/features/lesson/visuals/LessonVisualCanvas';

export function VisualExplainer({ content }: { content: LessonContent }) {
  return (
    <GlassPanel className="border-accent-violet/20">
      <h3 className="text-lg font-semibold">{content.visual.title}</h3>
      <p className="mt-1 text-sm text-zinc-400">{content.visual.caption}</p>
      <div className="mt-6">
        <LessonVisualCanvas visual={content.visual} />
      </div>
    </GlassPanel>
  );
}
