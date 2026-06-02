import { cn } from '@/lib/cn';

export function GlassPanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('glass rounded-2xl p-4 md:p-6', className)}>{children}</div>
  );
}
