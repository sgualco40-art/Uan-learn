import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { linspace, type WaveformType, waveform } from '@/simulations/engine/signals';

const types: { id: WaveformType; label: string }[] = [
  { id: 'sin', label: 'Sinusoidal' },
  { id: 'cos', label: 'Coseno' },
  { id: 'square', label: 'Cuadrada (Fourier)' },
  { id: 'tri', label: 'Triangular' },
];

export function WaveformsLab() {
  const [type, setType] = useState<WaveformType>('sin');
  const [freq, setFreq] = useState(1);
  const [amp, setAmp] = useState(1);
  const [harmonics, setHarmonics] = useState(7);

  const t = useMemo(() => linspace(0, 2, 400), []);
  const y = useMemo(() => waveform(type, t, freq, amp, harmonics), [type, t, freq, amp, harmonics]);

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="amber">Señales · Cap. 1</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Formas de onda CT</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Explora señales continuas: sinusoides y aproximaciones por armónicos.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {types.map((w) => (
          <button
            key={w.id}
            type="button"
            onClick={() => setType(w.id)}
            className={`rounded-lg px-3 py-1.5 text-sm ${
              type === w.id ? 'bg-accent-amber/20 text-accent-amber' : 'bg-white/5 text-zinc-400'
            }`}
          >
            {w.label}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="lg:col-span-2">
          <TimeSeriesChart
            time={t}
            series={[{ label: 'x(t)', data: y, color: '#fbbf24' }]}
            height={280}
          />
        </GlassPanel>
        <GlassPanel className="space-y-4">
          <ParameterSlider label="Frecuencia" symbol="f" unit=" Hz" value={freq} min={0.5} max={5} step={0.1} onChange={setFreq} />
          <ParameterSlider label="Amplitud" symbol="A" value={amp} min={0.2} max={2} step={0.1} onChange={setAmp} />
          {(type === 'square' || type === 'tri') && (
            <ParameterSlider label="Armónicos" symbol="N" value={harmonics} min={1} max={21} step={2} onChange={setHarmonics} />
          )}
          <p className="text-xs text-zinc-500">Periodo T = 1/f ≈ {(1 / freq).toFixed(2)} s</p>
        </GlassPanel>
      </div>
    </div>
  );
}
