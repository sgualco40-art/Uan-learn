import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { simulateMSD } from '@/simulations/engine/odeSolver';

export function PhasePortraitLab() {
  const [zeta, setZeta] = useState(0.2);
  const [omegaN, setOmegaN] = useState(1.5);
  const [x0, setX0] = useState(1);
  const [v0, setV0] = useState(0);

  const result = useMemo(() => {
    const m = 1;
    const k = omegaN * omegaN;
    const c = 2 * zeta * omegaN;
    return simulateMSD({
      mass: m,
      damping: c,
      stiffness: k,
      force: 0,
      x0,
      v0,
    });
  }, [zeta, omegaN, x0, v0]);

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="cyan">DINA · Estado</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Plano de fase</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Trayectoria (x, ẋ) de un sistema masa–resorte–amortiguador sin forzamiento.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <GlassPanel>
          <p className="mb-2 text-xs text-zinc-500">Plano de fase: ẋ vs x</p>
          <TimeSeriesChart
            time={result.position}
            series={[{ label: 'ẋ(x)', data: result.velocity, color: '#a78bfa' }]}
            height={260}
          />
        </GlassPanel>
        <GlassPanel>
          <p className="mb-2 text-xs text-zinc-500">x(t)</p>
          <TimeSeriesChart
            time={result.time}
            series={[{ label: 'x', data: result.position, color: '#22d3ee' }]}
            height={260}
          />
        </GlassPanel>
      </div>
      <GlassPanel className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ParameterSlider label="ζ" symbol="ζ" value={zeta} min={0.05} max={1} step={0.05} onChange={setZeta} />
        <ParameterSlider label="ωₙ" symbol="rad/s" value={omegaN} min={0.5} max={3} step={0.1} onChange={setOmegaN} />
        <ParameterSlider label="x₀" symbol="m" value={x0} min={-2} max={2} step={0.1} onChange={setX0} />
        <ParameterSlider label="ẋ₀" symbol="m/s" value={v0} min={-2} max={2} step={0.1} onChange={setV0} />
      </GlassPanel>
    </div>
  );
}
