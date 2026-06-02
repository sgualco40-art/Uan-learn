import { motion } from 'framer-motion';
import type { LessonVisual } from '@/types/lessonContent';

function PipelineVisual() {
  const steps = ['Sistema físico', 'Modelo', 'Solución', 'Interpretación'];
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-cyan/20 text-xs font-semibold text-accent-cyan"
          >
            {i + 1}
          </motion.div>
          <span className="text-sm text-zinc-300">{s}</span>
          {i < steps.length - 1 && (
            <span className="hidden text-zinc-600 sm:inline">→</span>
          )}
        </div>
      ))}
    </div>
  );
}

function VariablesVisual() {
  return (
    <svg viewBox="0 0 360 120" className="mx-auto h-32 w-full max-w-md">
      <rect x="20" y="40" width="80" height="40" rx="8" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" />
      <text x="60" y="65" textAnchor="middle" fill="#22d3ee" fontSize="12">
        u(t)
      </text>
      <path d="M100 60 H140" stroke="#71717a" markerEnd="url(#arrow)" />
      <rect x="140" y="30" width="80" height="60" rx="8" fill="rgba(167,139,250,0.2)" stroke="#a78bfa" />
      <text x="180" y="55" textAnchor="middle" fill="#a78bfa" fontSize="11">
        Sistema
      </text>
      <text x="180" y="72" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        x(t)
      </text>
      <path d="M220 60 H260" stroke="#71717a" />
      <rect x="260" y="40" width="80" height="40" rx="8" fill="rgba(52,211,153,0.2)" stroke="#34d399" />
      <text x="300" y="65" textAnchor="middle" fill="#34d399" fontSize="12">
        y(t)
      </text>
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="#71717a" />
        </marker>
      </defs>
    </svg>
  );
}

function ClassificationVisual() {
  const items = [
    { label: 'Lineal', color: '#22d3ee' },
    { label: 'Continuo', color: '#a78bfa' },
    { label: 'Invariante', color: '#34d399' },
    { label: 'Análogo', color: '#fbbf24' },
  ];
  return (
    <div className="grid grid-cols-2 gap-3">
      {items.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="rounded-xl border border-white/10 p-4 text-center"
          style={{ borderColor: `${item.color}40` }}
        >
          <div className="mx-auto mb-2 h-2 w-8 rounded-full" style={{ background: item.color }} />
          <span className="text-sm font-medium" style={{ color: item.color }}>
            {item.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

function MechanicalElementsVisual() {
  return (
    <svg viewBox="0 0 320 100" className="mx-auto h-28 w-full max-w-sm">
      <text x="40" y="25" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        m
      </text>
      <rect x="20" y="35" width="40" height="35" rx="4" fill="url(#mg)" />
      <text x="120" y="25" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        c
      </text>
      <rect x="100" y="42" width="40" height="8" fill="#22d3ee" />
      <line x1="100" y1="50" x2="140" y2="50" stroke="#22d3ee" strokeWidth="2" />
      <text x="200" y="25" textAnchor="middle" fill="#a1a1aa" fontSize="10">
        k
      </text>
      <path d="M180 50 Q200 20 220 50 Q240 80 260 50" fill="none" stroke="#a78bfa" strokeWidth="2" />
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FbdVisual() {
  return (
    <svg viewBox="0 0 280 100" className="mx-auto h-28 w-full max-w-xs">
      <rect x="100" y="35" width="50" height="40" rx="6" fill="rgba(34,211,238,0.3)" stroke="#22d3ee" />
      <text x="125" y="60" textAnchor="middle" fill="#fff" fontSize="11">
        m
      </text>
      <line x1="125" y1="35" x2="125" y2="15" stroke="#34d399" markerEnd="url(#a2)" />
      <text x="125" y="12" textAnchor="middle" fill="#34d399" fontSize="9">
        F
      </text>
      <line x1="100" y1="55" x2="70" y2="55" stroke="#f87171" />
      <text x="55" y="58" textAnchor="end" fill="#f87171" fontSize="9">
        kx
      </text>
      <line x1="150" y1="55" x2="180" y2="55" stroke="#fbbf24" />
      <text x="195" y="58" fill="#fbbf24" fontSize="9">
        cẋ
      </text>
      <defs>
        <marker id="a2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="#34d399" />
        </marker>
      </defs>
    </svg>
  );
}

function MsdVisual() {
  return (
    <svg viewBox="0 0 300 80" className="mx-auto h-24 w-full max-w-sm">
      <line x1="20" y1="60" x2="280" y2="60" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />
      <line x1="40" y1="60" x2="40" y2="25" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      <path d="M50 45 Q70 25 90 45" fill="none" stroke="#a78bfa" strokeWidth="2" />
      <rect x="110" y="35" width="45" height="35" rx="6" fill="url(#mg2)" />
      <text x="20" y="75" fill="#71717a" fontSize="10">
        mẍ + cẋ + kx = F
      </text>
      <defs>
        <linearGradient id="mg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function StateSpaceVisual() {
  return (
    <div className="space-y-2 font-mono text-sm text-accent-cyan">
      <p>ẋ = A x + B u</p>
      <p>y = C x + D u</p>
      <div className="mt-3 grid grid-cols-4 gap-2 text-center text-xs text-zinc-400">
        {['A', 'B', 'C', 'D'].map((m) => (
          <div key={m} className="rounded-lg bg-white/5 py-2">
            {m}
          </div>
        ))}
      </div>
    </div>
  );
}

function BlockDiagramVisual() {
  return (
    <svg viewBox="0 0 340 90" className="mx-auto h-24 w-full max-w-md">
      <rect x="10" y="35" width="40" height="20" rx="4" fill="rgba(34,211,238,0.2)" stroke="#22d3ee" />
      <text x="30" y="49" textAnchor="middle" fill="#22d3ee" fontSize="10">
        u
      </text>
      <line x1="50" y1="45" x2="70" y2="45" stroke="#71717a" />
      <circle cx="78" cy="45" r="12" fill="rgba(167,139,250,0.2)" stroke="#a78bfa" />
      <text x="78" y="49" textAnchor="middle" fill="#a78bfa" fontSize="14">
        Σ
      </text>
      <line x1="90" y1="45" x2="110" y2="45" stroke="#71717a" />
      <rect x="110" y="32" width="36" height="26" rx="4" fill="rgba(255,255,255,0.08)" stroke="#71717a" />
      <text x="128" y="49" textAnchor="middle" fill="#fff" fontSize="11">
        ∫
      </text>
      <line x1="146" y1="45" x2="180" y2="45" stroke="#71717a" />
      <rect x="180" y="35" width="40" height="20" rx="4" fill="rgba(52,211,153,0.2)" stroke="#34d399" />
      <text x="200" y="49" textAnchor="middle" fill="#34d399" fontSize="10">
        y
      </text>
      <path d="M128 58 Q128 75 78 75 Q40 75 40 58" fill="none" stroke="#f87171" strokeDasharray="4 2" />
      <text x="100" y="82" fill="#71717a" fontSize="9">
        realimentación
      </text>
    </svg>
  );
}

function FirstOrderVisual() {
  return (
    <svg viewBox="0 0 280 100" className="mx-auto h-28 w-full max-w-xs">
      <path
        d="M30 80 Q80 75 100 55 T180 40 T250 35"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="2"
      />
      <line x1="30" y1="80" x2="250" y2="80" stroke="rgba(255,255,255,0.1)" />
      <line x1="30" y1="20" x2="30" y2="80" stroke="rgba(255,255,255,0.1)" />
      <line x1="30" y1="35" x2="250" y2="35" stroke="#a78bfa" strokeDasharray="4 2" />
      <text x="255" y="38" fill="#a78bfa" fontSize="9">
        K
      </text>
      <line x1="100" y1="80" x2="100" y2="55" stroke="#fbbf24" strokeDasharray="3 2" />
      <text x="100" y="92" textAnchor="middle" fill="#fbbf24" fontSize="9">
        τ
      </text>
    </svg>
  );
}

const visualMap: Record<string, () => JSX.Element> = {
  'modeling-pipeline': PipelineVisual,
  'variables-diagram': VariablesVisual,
  'system-classification': ClassificationVisual,
  'mechanical-elements': MechanicalElementsVisual,
  'fbd-forces': FbdVisual,
  'msd-equation': MsdVisual,
  'state-space': StateSpaceVisual,
  'block-diagram': BlockDiagramVisual,
  'first-order-response': FirstOrderVisual,
};

export function LessonVisualCanvas({ visual }: { visual: LessonVisual }) {
  const Renderer = visualMap[visual.id] ?? PipelineVisual;
  return (
    <div className="space-y-4">
      <Renderer />
      <ul className="space-y-2">
        {visual.points.map((p, i) => (
          <motion.li
            key={p}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center gap-2 text-sm text-zinc-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
            {p}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
