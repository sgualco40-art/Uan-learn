import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';

/** G(s) = K / (s² + 2s + 1) — polos al variar K */
function rootsForK(K: number): { re: number; im: number }[] {
  const a = 1;
  const b = 2;
  const c = 1 + K;
  const disc = b * b - 4 * a * c;
  if (disc >= 0) {
    const s1 = (-b + Math.sqrt(disc)) / 2;
    const s2 = (-b - Math.sqrt(disc)) / 2;
    return [
      { re: s1, im: 0 },
      { re: s2, im: 0 },
    ];
  }
  const re = -b / 2;
  const im = Math.sqrt(-disc) / 2;
  return [
    { re, im },
    { re, im: -im },
  ];
}

export function RootLocusLab() {
  const [K, setK] = useState(2);
  const poles = useMemo(() => rootsForK(K), [K]);
  const scale = 50;
  const cx = 150;
  const cy = 100;

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="cyan">Capítulo 14–15</Badge>
        <h1 className="mt-2 text-2xl font-bold">Lugar de raíces</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Polos de <span className="font-mono">s² + 2s + (1+K) = 0</span> al variar K.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="space-y-4">
          <ParameterSlider label="Ganancia" symbol="K" value={K} min={0} max={20} step={0.5} onChange={setK} />
          <ul className="space-y-1 font-mono text-sm text-zinc-300">
            {poles.map((p, i) => (
              <li key={i}>
                s{i + 1} = {p.re.toFixed(3)} {p.im !== 0 ? `± j${Math.abs(p.im).toFixed(3)}` : ''}
              </li>
            ))}
          </ul>
        </GlassPanel>
        <GlassPanel className="lg:col-span-2">
          <svg viewBox="0 0 300 200" className="mx-auto h-56 w-full max-w-md">
            <line x1="0" y1={cy} x2="300" y2={cy} stroke="rgba(255,255,255,0.15)" />
            <line x1={cx} y1="0" x2={cx} y2="200" stroke="rgba(255,255,255,0.15)" />
            {poles.map((p, i) => (
              <circle
                key={i}
                cx={cx + p.re * scale}
                cy={cy - p.im * scale}
                r="8"
                fill="none"
                stroke="#f87171"
                strokeWidth="2"
              />
            ))}
          </svg>
        </GlassPanel>
      </div>
    </div>
  );
}
