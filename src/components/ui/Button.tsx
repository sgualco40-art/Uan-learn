import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: Variant;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-accent-cyan to-cyan-600 text-zinc-950 font-semibold shadow-glow hover:opacity-95',
  secondary: 'glass text-zinc-100 hover:bg-white/10',
  ghost: 'text-zinc-400 hover:text-zinc-100 hover:bg-white/5',
};

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm transition-colors disabled:opacity-50',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
