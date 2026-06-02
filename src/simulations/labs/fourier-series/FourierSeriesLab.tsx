import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { linspace, squareFourier } from '@/simulations/engine/signals';

export function FourierSeriesLab() {
  const [N, setN] = useState(1);
  const [period, setPeriod] = useState(1);
  const [amp, setAmp] = useState(1);

  const t = useMemo(() => linspace(0, 2 * period, 500), [period]);
  const ideal = useMemo(
    () =>
      t.map((ti) => {
        const s = Math.sin((2 * Math.PI * ti) / period);
        return amp * (s >= 0 ? 1 : -1);
      }),
    [t, period, amp]
  );
  const approx = useMemo(() => squareFourier(t, period, N, amp), [t, period, N, amp]);

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="amber">Señales · Cap. 3</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Serie de Fourier</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Suma de armónicos impares aproximando una onda cuadrada.
        </p>
      </div>
      <GlassPanel>
        <TimeSeriesChart
          time={t}
          series={[
            { label: 'Ideal', data: ideal, color: 'rgba(161,161,170,0.5)' },
            { label: `N=${N}`, data: approx, color: '#fbbf24' },
          ]}
          height={300}
        />
      </GlassPanel>
      <GlassPanel className="grid gap-4 sm:grid-cols-3">
        <ParameterSlider label="Armónicos" symbol="N" value={N} min={1} max={21} step={2} onChange={setN} />
        <ParameterSlider label="Periodo" symbol="T" unit=" s" value={period} min={0.5} max={2} step={0.1} onChange={setPeriod} />
        <ParameterSlider label="Amplitud" symbol="A" value={amp} min={0.5} max={2} step={0.1} onChange={setAmp} />
      </GlassPanel>
    </div>
  );
}
