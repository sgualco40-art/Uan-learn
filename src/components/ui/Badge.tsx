import { cn } from '@/lib/cn';

type Tone = 'cyan' | 'violet' | 'amber' | 'neutral';

const tones: Record<Tone, string> = {
  cyan: 'bg-accent-cyan/15 text-accent-cyan border-accent-cyan/30',
  violet: 'bg-accent-violet/15 text-accent-violet border-accent-violet/30',
  amber: 'bg-accent-amber/15 text-accent-amber border-accent-amber/30',
  neutral: 'bg-white/5 text-zinc-400 border-white/10',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
