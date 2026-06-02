import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
/** Planta 2.º orden + control P: F = Kp·(r - x) */
export function PidLab() {
  const [m, setM] = useState(1);
  const [c, setC] = useState(2);
  const [k, setK] = useState(4);
  const [kp, setKp] = useState(8);

  const result = useMemo(() => {
    const dt = 0.01;
    const steps = 400;
    const time: number[] = [];
    const y: number[] = [];
    const r = 1;
    let x = 0;
    let v = 0;
    for (let i = 0; i <= steps; i++) {
      const t = i * dt;
      time.push(t);
      y.push(x);
      const e = r - x;
      const F = kp * e;
      const a = (F - c * v - k * x) / m;
      v += a * dt;
      x += v * dt;
    }
    return { time, position: y };
  }, [m, c, k, kp]);

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="violet">Capítulo 15</Badge>
        <h1 className="mt-2 text-2xl font-bold">Control proporcional</h1>
        <p className="mt-2 text-sm text-zinc-400">Seguimiento de referencia r = 1 con F = Kp·(r − x).</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="space-y-4">
          <ParameterSlider label="Kp" symbol="Kp" value={kp} min={0} max={30} step={1} onChange={setKp} />
          <ParameterSlider label="m" symbol="m" value={m} min={0.5} max={3} step={0.1} onChange={setM} />
          <ParameterSlider label="c" symbol="c" value={c} min={0.5} max={5} step={0.1} onChange={setC} />
          <ParameterSlider label="k" symbol="k" value={k} min={1} max={10} step={0.5} onChange={setK} />
        </GlassPanel>
        <GlassPanel className="lg:col-span-2">
          <TimeSeriesChart
            time={result.time}
            series={[{ label: 'x(t)', data: result.position, color: '#22d3ee' }]}
            height={260}
          />
          <p className="mt-2 text-center text-xs text-zinc-500">Línea de referencia r = 1 (escalón unitario)</p>
        </GlassPanel>
      </div>
    </div>
  );
}
