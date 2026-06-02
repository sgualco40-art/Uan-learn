import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { simulateMSD } from '@/simulations/engine/odeSolver';

export function EnergyMSDLab() {
  const [mass, setMass] = useState(1);
  const [damping, setDamping] = useState(0.3);
  const [stiffness, setStiffness] = useState(4);
  const [x0, setX0] = useState(1);
  const [v0, setV0] = useState(0);

  const result = useMemo(
    () =>
      simulateMSD({
        mass,
        damping,
        stiffness,
        force: 0,
        x0,
        v0,
      }),
    [mass, damping, stiffness, x0, v0]
  );

  const kinetic = result.velocity.map((v) => 0.5 * mass * v * v);
  const potential = result.position.map((x) => 0.5 * stiffness * x * x);
  const total = kinetic.map((k, i) => k + potential[i]);

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="cyan">DINA · Energía</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Energía en el MSD</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Cinética ½mẋ², potencial ½kx² y total (con disipación por amortiguamiento).
        </p>
      </div>
      <GlassPanel>
        <TimeSeriesChart
          time={result.time}
          series={[
            { label: 'K', data: kinetic, color: '#22d3ee' },
            { label: 'U', data: potential, color: '#a78bfa' },
            { label: 'E', data: total, color: '#34d399' },
          ]}
          height={280}
        />
      </GlassPanel>
      <GlassPanel className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ParameterSlider label="m" symbol="kg" value={mass} min={0.5} max={3} step={0.1} onChange={setMass} />
        <ParameterSlider label="c" symbol="N·s/m" value={damping} min={0} max={2} step={0.05} onChange={setDamping} />
        <ParameterSlider label="k" symbol="N/m" value={stiffness} min={1} max={10} step={0.5} onChange={setStiffness} />
        <ParameterSlider label="x₀" symbol="m" value={x0} min={-1.5} max={1.5} step={0.1} onChange={setX0} />
        <ParameterSlider label="ẋ₀" symbol="m/s" value={v0} min={-2} max={2} step={0.1} onChange={setV0} />
      </GlassPanel>
    </div>
  );
}
