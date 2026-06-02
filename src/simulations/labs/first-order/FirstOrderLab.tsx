import { useMemo, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { simulateFirstOrder } from '@/simulations/engine/firstOrder';

const defaults = {
  tau: 1.5,
  gain: 1,
  stepMagnitude: 1,
  y0: 0,
};

export function FirstOrderLab() {
  const [params, setParams] = useState(defaults);
  const [tick, setTick] = useState(0);

  const result = useMemo(() => simulateFirstOrder(params), [params, tick]);

  const yFinal = params.gain * params.stepMagnitude;
  const atTau = result.output.find((_, i) => result.time[i] >= params.tau);
  const pct63 = atTau !== undefined ? ((atTau / yFinal) * 100).toFixed(0) : '—';

  const set = <K extends keyof typeof defaults>(key: K, value: (typeof defaults)[K]) =>
    setParams((p) => ({ ...p, [key]: value }));

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="cyan">Capítulo 4 · Lab</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">
          Respuesta de primer orden
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400 md:text-base">
          Modelo{' '}
          <span className="font-mono text-accent-cyan">τ·ẏ + y = K·u</span> con entrada escalón.
          G(s) = K/(τs + 1).
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="lg:col-span-2">
          <TimeSeriesChart
            time={result.time}
            series={[{ label: 'y(t)', data: result.output, color: '#22d3ee' }]}
            height={260}
          />
          <p className="mt-3 text-center font-mono text-xs text-zinc-500">
            y(t) = K·A·(1 − e^(−t/τ)) para escalón de magnitud A
          </p>
        </GlassPanel>

        <GlassPanel className="space-y-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Parámetros
          </h2>
          <ParameterSlider label="Constante de tiempo" symbol="τ" unit=" s" value={params.tau} min={0.2} max={5} step={0.1} onChange={(v) => set('tau', v)} />
          <ParameterSlider label="Ganancia" symbol="K" value={params.gain} min={0.5} max={3} step={0.1} onChange={(v) => set('gain', v)} />
          <ParameterSlider label="Escalón" symbol="A" value={params.stepMagnitude} min={0.5} max={2} step={0.1} onChange={(v) => set('stepMagnitude', v)} />
          <ParameterSlider label="Cond. inicial" symbol="y₀" value={params.y0} min={0} max={1} step={0.05} onChange={(v) => set('y0', v)} />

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
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-zinc-500">Valor final</p>
          <p className="mt-1 font-mono text-xl text-accent-cyan">{yFinal.toFixed(3)}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-zinc-500">Polo</p>
          <p className="mt-1 font-mono text-xl text-accent-violet">s = −{(1 / params.tau).toFixed(3)}</p>
        </div>
        <div className="glass rounded-xl p-4">
          <p className="text-xs text-zinc-500">~63% en t = τ</p>
          <p className="mt-1 font-mono text-xl text-emerald-400">{pct63}%</p>
        </div>
      </div>
    </div>
  );
}
