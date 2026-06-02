import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { linspace, waveform, sampleContinuous } from '@/simulations/engine/signals';

export function SamplingLab() {
  const [fSignal, setFSignal] = useState(3);
  const [fSample, setFSample] = useState(8);

  const t = useMemo(() => linspace(0, 1, 500), []);
  const continuous = useMemo(() => waveform('sin', t, fSignal, 1), [t, fSignal]);
  const { tS, values, tRecon, recon } = useMemo(
    () => sampleContinuous(t, continuous, fSample),
    [t, continuous, fSample]
  );

  const aliasing = fSignal > fSample / 2;
  const tStem = tS;
  const stemY = values;

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="amber">Señales · Cap. 7</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Muestreo y aliasing</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Comparación señal CT, muestras y reconstrucción sinc. Condición: fₛ &gt; 2fₘ.
        </p>
      </div>
      {aliasing && (
        <p className="rounded-lg bg-amber-500/15 px-4 py-2 text-sm text-amber-300">
          fₛ = {fSample} Hz &lt; 2·f = {2 * fSignal} Hz → posible aliasing.
        </p>
      )}
      <GlassPanel>
        <TimeSeriesChart
          time={t}
          series={[
            { label: 'x(t)', data: continuous, color: '#71717a' },
            { label: 'recon', data: recon, color: '#fbbf24' },
          ]}
          height={220}
        />
        <TimeSeriesChart
          time={tStem}
          series={[{ label: 'muestras', data: stemY, color: '#22d3ee' }]}
          height={120}
        />
      </GlassPanel>
      <GlassPanel className="grid gap-4 sm:grid-cols-2">
        <ParameterSlider label="Frec. señal" symbol="f" unit=" Hz" value={fSignal} min={1} max={12} step={0.5} onChange={setFSignal} />
        <ParameterSlider label="Frec. muestreo" symbol="fₛ" unit=" Hz" value={fSample} min={4} max={24} step={1} onChange={setFSample} />
      </GlassPanel>
    </div>
  );
}
