import type { LessonContent } from '@/types/lessonContent';
import { GlassPanel } from '@/components/ui/GlassPanel';

export function TheoryPanel({ content }: { content: LessonContent }) {
  return (
    <div className="space-y-4">
      <GlassPanel>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
          Objetivos
        </h3>
        <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-zinc-300">
          {content.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </GlassPanel>

      {content.theory.map((section) => (
        <GlassPanel key={section.title}>
          <h3 className="font-semibold text-zinc-100">{section.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">{section.body}</p>
        </GlassPanel>
      ))}

      {content.equations && content.equations.length > 0 && (
        <GlassPanel className="border-accent-cyan/20">
          <h3 className="text-sm font-semibold text-accent-cyan">Ecuaciones clave</h3>
          <div className="mt-3 space-y-2">
            {content.equations.map((eq) => (
              <p key={eq} className="font-mono text-sm text-zinc-200">
                {eq}
              </p>
            ))}
          </div>
        </GlassPanel>
      )}
    </div>
  );
}
