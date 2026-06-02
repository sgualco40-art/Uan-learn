import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { simulateMSD } from '@/simulations/engine/odeSolver';

/** Modelo simplificado: J·ω̇ + b·ω = K·V (escalón en voltaje) */
export function MotorDCLab() {
  const [J, setJ] = useState(0.01);
  const [b, setB] = useState(0.05);
  const [K, setK] = useState(0.2);
  const [V, setV] = useState(12);

  const result = useMemo(
    () =>
      simulateMSD(
        { mass: J, damping: b, stiffness: 0.001, force: K * V, x0: 0, v0: 0 },
        4,
        0.005
      ),
    [J, b, K, V]
  );

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="violet">Capítulo 10</Badge>
        <h1 className="mt-2 text-2xl font-bold">Motor DC (simplificado)</h1>
        <p className="mt-2 text-sm text-zinc-400">Velocidad angular ω(t) ante voltaje constante.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="space-y-4">
          <ParameterSlider label="Inercia" symbol="J" value={J} min={0.001} max={0.05} step={0.001} onChange={setJ} />
          <ParameterSlider label="Fricción" symbol="b" value={b} min={0.01} max={0.2} step={0.01} onChange={setB} />
          <ParameterSlider label="Constante" symbol="K" value={K} min={0.05} max={0.5} step={0.01} onChange={setK} />
          <ParameterSlider label="Voltaje" symbol="V" unit=" V" value={V} min={1} max={24} step={1} onChange={setV} />
        </GlassPanel>
        <GlassPanel className="lg:col-span-2">
          <TimeSeriesChart
            time={result.time}
            series={[{ label: 'ω(t)', data: result.velocity, color: '#22d3ee' }]}
            height={260}
          />
          <p className="mt-2 text-center text-xs text-zinc-500">
            ω_final ≈ {(K * V) / b} rad/s (régimen permanente ideal)
          </p>
        </GlassPanel>
      </div>
    </div>
  );
}
