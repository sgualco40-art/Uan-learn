import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { simulateFirstOrder } from '@/simulations/engine/firstOrder';

/** C·dT/dt = (T∞ - T)/R → τ = R·C */
export function ThermalLab() {
  const [tau, setTau] = useState(120);
  const [tAmbient, setTAmbient] = useState(25);
  const [t0, setT0] = useState(15);

  const result = useMemo(() => {
    const sim = simulateFirstOrder(
      { tau, gain: 1, stepMagnitude: tAmbient, y0: t0 },
      600,
      1
    );
    return sim;
  }, [tau, tAmbient, t0]);

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="cyan">Capítulo 11</Badge>
        <h1 className="mt-2 text-2xl font-bold">Sistema térmico</h1>
        <p className="mt-2 text-sm text-zinc-400">Temperatura T(t) hacia ambiente T∞.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="space-y-4">
          <ParameterSlider label="τ = R·C" symbol="τ" unit=" s" value={tau} min={30} max={300} step={10} onChange={setTau} />
          <ParameterSlider label="Ambiente" symbol="T∞" unit=" °C" value={tAmbient} min={10} max={40} step={1} onChange={setTAmbient} />
          <ParameterSlider label="Inicial" symbol="T₀" unit=" °C" value={t0} min={5} max={35} step={1} onChange={setT0} />
        </GlassPanel>
        <GlassPanel className="lg:col-span-2">
          <TimeSeriesChart
            time={result.time}
            series={[{ label: 'T(t) °C', data: result.output, color: '#f97316' }]}
            height={260}
          />
        </GlassPanel>
      </div>
    </div>
  );
}
