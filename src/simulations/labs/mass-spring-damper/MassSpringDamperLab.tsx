import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RotateCcw } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { MassSpringVisual } from './MassSpringVisual';
import { simulateMSD } from '@/simulations/engine/odeSolver';

const defaults = {
  mass: 2,
  damping: 4,
  stiffness: 20,
  force: 0,
  x0: 0.3,
  v0: 0,
};

export function MassSpringDamperLab() {
  const [params, setParams] = useState(defaults);
  const [tick, setTick] = useState(0);
  const result = useMemo(() => simulateMSD(params), [params, tick]);

  const currentX = result.position[Math.min(result.position.length - 1, Math.floor(result.position.length / 3))] ?? 0;
  const displayX = result.position[result.position.length - 1] ?? 0;

  const zetaLabel =
    result.zeta < 0.99
      ? 'Subamortiguado'
      : result.zeta <= 1.01
        ? 'Crítico'
        : 'Sobreamortiguado';

  const set = <K extends keyof typeof defaults>(key: K, value: (typeof defaults)[K]) =>
    setParams((p) => ({ ...p, [key]: value }));

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="violet">Capítulo 2 · Lab</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
          Masa–resorte–amortiguador
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400 md:text-base">
          Modelo{' '}
          <span className="font-mono text-accent-cyan">m ẍ + c ẋ + k x = F</span>.
          Ajusta parámetros y observa la respuesta temporal.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="lg:col-span-2 space-y-4">
          <MassSpringVisual position={displayX} mass={params.mass} />
          <TimeSeriesChart
            time={result.time}
            series={[
              { label: 'x(t)', data: result.position, color: '#22d3ee' },
              { label: 'v(t)', data: result.velocity, color: '#a78bfa' },
            ]}
            height={240}
          />
        </GlassPanel>

        <GlassPanel className="space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Parámetros
          </h2>
          <ParameterSlider label="Masa" symbol="m" unit=" kg" value={params.mass} min={0.5} max={10} step={0.1} onChange={(v) => set('mass', v)} />
          <ParameterSlider label="Amortiguamiento" symbol="c" unit=" N·s/m" value={params.damping} min={0} max={20} step={0.1} onChange={(v) => set('damping', v)} />
          <ParameterSlider label="Rigidez" symbol="k" unit=" N/m" value={params.stiffness} min={1} max={80} step={1} onChange={(v) => set('stiffness', v)} />
          <ParameterSlider label="Fuerza" symbol="F" unit=" N" value={params.force} min={0} max={15} step={0.5} onChange={(v) => set('force', v)} />
          <ParameterSlider label="Pos. inicial" symbol="x₀" unit=" m" value={params.x0} min={-0.5} max={0.5} step={0.01} onChange={(v) => set('x0', v)} />
          <ParameterSlider label="Vel. inicial" symbol="v₀" unit=" m/s" value={params.v0} min={-2} max={2} step={0.1} onChange={(v) => set('v0', v)} />

          <div className="flex gap-2 pt-2">
            <Button variant="primary" className="flex-1" onClick={() => setTick((t) => t + 1)}>
              <Play className="h-4 w-4" />
              Simular
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setParams(defaults);
                setTick((t) => t + 1);
              }}
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </GlassPanel>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'ζ (amortiguamiento)', value: result.zeta.toFixed(3), sub: zetaLabel },
          { label: 'ωₙ (rad/s)', value: result.omegaN.toFixed(3), sub: 'Frecuencia natural' },
          { label: 'x en t ≈ 2.5 s', value: currentX.toFixed(4), sub: 'Desplazamiento' },
        ].map((m) => (
          <motion.div
            key={m.label}
            layout
            className="glass rounded-xl p-4"
          >
            <p className="text-xs text-zinc-500">{m.label}</p>
            <p className="mt-1 font-mono text-xl text-accent-cyan">{m.value}</p>
            <p className="mt-1 text-xs text-zinc-500">{m.sub}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
