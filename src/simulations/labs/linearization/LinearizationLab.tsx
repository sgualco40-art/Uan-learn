import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';

/** y = a x², linearización en x₀: y ≈ f(x₀) + f'(x₀)(x - x₀) */
export function LinearizationLab() {
  const [x0, setX0] = useState(1);
  const [a, setA] = useState(1);
  const [amplitude, setAmplitude] = useState(0.2);

  const { time, nonlinear, linear, error } = useMemo(() => {
    const t: number[] = [];
    const ynl: number[] = [];
    const yl: number[] = [];
    const err: number[] = [];
    const f = (x: number) => a * x * x;
    const fp = (x: number) => 2 * a * x;
    const y0 = f(x0);
    const slope = fp(x0);
    for (let i = 0; i <= 200; i++) {
      const timeVal = i * 0.05;
      const x = x0 + amplitude * Math.sin(timeVal * 2);
      t.push(timeVal);
      const yn = f(x);
      const ylin = y0 + slope * (x - x0);
      ynl.push(yn);
      yl.push(ylin);
      err.push(Math.abs(yn - ylin));
    }
    return { time: t, nonlinear: ynl, linear: yl, error: err };
  }, [x0, a, amplitude]);

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="cyan">Capítulo 9</Badge>
        <h1 className="mt-2 text-2xl font-bold">Linearización</h1>
        <p className="mt-2 text-sm text-zinc-400">
          No lineal <span className="font-mono">y = a·x²</span> vs aproximación tangente en x₀.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="space-y-4">
          <ParameterSlider label="Punto" symbol="x₀" value={x0} min={-2} max={2} step={0.1} onChange={setX0} />
          <ParameterSlider label="Coef." symbol="a" value={a} min={0.2} max={2} step={0.1} onChange={setA} />
          <ParameterSlider label="Perturb." symbol="δ" value={amplitude} min={0.05} max={0.5} step={0.05} onChange={setAmplitude} />
        </GlassPanel>
        <GlassPanel className="lg:col-span-2">
          <TimeSeriesChart
            time={time}
            series={[
              { label: 'y no lineal', data: nonlinear, color: '#a78bfa' },
              { label: 'y lineal', data: linear, color: '#22d3ee' },
            ]}
          />
          <p className="mt-2 text-center font-mono text-xs text-zinc-500">
            Error medio |Δy| ≈ {(error.reduce((s, v) => s + v, 0) / error.length).toFixed(4)}
          </p>
        </GlassPanel>
      </div>
    </div>
  );
}
