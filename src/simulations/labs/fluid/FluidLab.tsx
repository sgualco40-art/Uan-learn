import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { simulateFirstOrder } from '@/simulations/engine/firstOrder';

/** Tanque: A·dh/dt = q_in - q_out, q_out = h/R */
export function FluidLab() {
  const [R, setR] = useState(2);
  const [A, setA] = useState(1);
  const [qIn, setQIn] = useState(1);
  const [h0, setH0] = useState(0);

  const tau = R * A;
  const hFinal = R * qIn;

  const result = useMemo(
    () => simulateFirstOrder({ tau, gain: hFinal, stepMagnitude: 1, y0: h0 }, 20, 0.05),
    [tau, hFinal, h0]
  );

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="violet">Capítulo 12</Badge>
        <h1 className="mt-2 text-2xl font-bold">Sistema hidráulico (tanque)</h1>
        <p className="mt-2 text-sm text-zinc-400">Nivel h(t) con capacitancia A y resistencia R.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="space-y-4">
          <ParameterSlider label="Resistencia" symbol="R" value={R} min={0.5} max={5} step={0.1} onChange={setR} />
          <ParameterSlider label="Capacitancia" symbol="A" value={A} min={0.5} max={3} step={0.1} onChange={setA} />
          <ParameterSlider label="Caudal in" symbol="qᵢₙ" value={qIn} min={0.2} max={2} step={0.1} onChange={setQIn} />
          <ParameterSlider label="h₀" symbol="h₀" value={h0} min={0} max={2} step={0.1} onChange={setH0} />
          <p className="font-mono text-xs text-zinc-500">τ = {tau.toFixed(2)} s · h∞ = {hFinal.toFixed(2)} m</p>
        </GlassPanel>
        <GlassPanel className="lg:col-span-2">
          <TimeSeriesChart
            time={result.time}
            series={[{ label: 'h(t)', data: result.output, color: '#38bdf8' }]}
            height={260}
          />
        </GlassPanel>
      </div>
    </div>
  );
}
