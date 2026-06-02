import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { getPoles } from '@/simulations/engine/transferFunction';

export function PoleZeroLab() {
  const [zeta, setZeta] = useState(0.4);
  const [omegaN, setOmegaN] = useState(2);

  const poles = useMemo(() => getPoles({ gain: 1, zeta, omegaN }), [zeta, omegaN]);

  const scale = 40;
  const cx = 150;
  const cy = 100;

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="violet">Capítulo 8 · Plano s</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Polos en el plano complejo</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Polos de G(s) = ωₙ² / (s² + 2ζωₙs + ωₙ²)
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="space-y-4">
          <ParameterSlider label="ζ" symbol="ζ" value={zeta} min={0.05} max={1.5} step={0.05} onChange={setZeta} />
          <ParameterSlider label="ωₙ" symbol="ωₙ" unit=" rad/s" value={omegaN} min={0.5} max={4} step={0.1} onChange={setOmegaN} />
          <ul className="space-y-2 text-sm font-mono text-zinc-300">
            {poles.map((p, i) => (
              <li key={i}>
                s{i + 1} = {p.re.toFixed(3)} {p.im >= 0 ? '+' : ''}
                {p.im !== 0 ? ` j${p.im.toFixed(3)}` : ''}
              </li>
            ))}
          </ul>
        </GlassPanel>

        <GlassPanel className="lg:col-span-2">
          <svg viewBox="0 0 300 200" className="mx-auto h-56 w-full max-w-md">
            <line x1="0" y1={cy} x2="300" y2={cy} stroke="rgba(255,255,255,0.15)" />
            <line x1={cx} y1="0" x2={cx} y2="200" stroke="rgba(255,255,255,0.15)" />
            <text x="285" y={cy - 6} fill="#71717a" fontSize="10">
              Re(s)
            </text>
            <text x={cx + 6} y="12" fill="#71717a" fontSize="10">
              Im(s)
            </text>
            <circle cx={cx} cy={cy} r="3" fill="#22d3ee" />
            <text x={cx + 8} y={cy + 4} fill="#71717a" fontSize="9">
              0
            </text>
            {poles.map((p, i) => (
              <g key={i}>
                <text x="8" y={18 + i * 14} fill="#f87171" fontSize="10">
                  × polo
                </text>
                <circle
                  cx={cx + p.re * scale}
                  cy={cy - p.im * scale}
                  r="7"
                  fill="none"
                  stroke="#f87171"
                  strokeWidth="2"
                />
              </g>
            ))}
            <circle cx={cx - omegaN * scale * 0} cy={cy} r="5" fill="none" stroke="#34d399" strokeDasharray="3 2" opacity="0.5" />
          </svg>
          <p className="mt-2 text-center text-xs text-zinc-500">
            {zeta < 1 ? 'Polos complejos conjugados — respuesta oscilatoria' : 'Polos reales — sin oscilación'}
          </p>
        </GlassPanel>
      </div>
    </div>
  );
}
