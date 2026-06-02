import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { amSignal, linspace } from '@/simulations/engine/signals';

export function AMModulationLab() {
  const [fc, setFc] = useState(40);
  const [fm, setFm] = useState(3);
  const [mu, setMu] = useState(0.8);

  const t = useMemo(() => linspace(0, 0.15, 600), []);
  const { modulating, carrier, am } = useMemo(
    () => amSignal(t, fc, fm, 1, 1, mu),
    [t, fc, fm, mu]
  );

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="amber">Señales · Cap. 8</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Modulación AM</h1>
        <p className="mt-2 text-sm text-zinc-400">
          x(t) = [A_c + μ·m(t)]·cos(2πf_c t)
        </p>
      </div>
      <div className="grid gap-4">
        <GlassPanel>
          <p className="mb-2 text-xs text-zinc-500">Mensaje m(t)</p>
          <TimeSeriesChart time={t} series={[{ label: 'm', data: modulating, color: '#22d3ee' }]} height={120} />
        </GlassPanel>
        <GlassPanel>
          <p className="mb-2 text-xs text-zinc-500">Portadora y señal AM</p>
          <TimeSeriesChart
            time={t}
            series={[
              { label: 'AM', data: am, color: '#fbbf24' },
            ]}
            height={200}
          />
        </GlassPanel>
      </div>
      <GlassPanel className="grid gap-4 sm:grid-cols-3">
        <ParameterSlider label="f_c" symbol="Hz" value={fc} min={20} max={80} step={5} onChange={setFc} />
        <ParameterSlider label="f_m" symbol="Hz" value={fm} min={1} max={10} step={0.5} onChange={setFm} />
        <ParameterSlider label="Índice μ" symbol="μ" value={mu} min={0.1} max={1.2} step={0.05} onChange={setMu} />
      </GlassPanel>
    </div>
  );
}
