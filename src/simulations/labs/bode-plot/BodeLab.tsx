import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { evaluateFrequencyResponse } from '@/simulations/engine/transferFunction';

function logSpace(min: number, max: number, n: number) {
  const logMin = Math.log10(min);
  const logMax = Math.log10(max);
  return Array.from({ length: n }, (_, i) => Math.pow(10, logMin + ((logMax - logMin) * i) / (n - 1)));
}

export function BodeLab() {
  const [gain, setGain] = useState(1);
  const [zeta, setZeta] = useState(0.5);
  const [omegaN, setOmegaN] = useState(2);

  const omegas = useMemo(() => logSpace(0.1, 10 * omegaN, 200), [omegaN]);
  const { magnitudeDb, phaseDeg } = useMemo(
    () => evaluateFrequencyResponse({ gain, zeta, omegaN }, omegas),
    [gain, zeta, omegaN, omegas]
  );

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="cyan">Capítulo 8 · Bode</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Diagrama de Bode</h1>
        <p className="mt-2 text-sm text-zinc-400">
          G(s) = K·ωₙ² / (s² + 2ζωₙs + ωₙ²)
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="space-y-4 lg:col-span-1">
          <ParameterSlider label="Ganancia" symbol="K" value={gain} min={0.5} max={3} step={0.1} onChange={setGain} />
          <ParameterSlider label="Amortiguamiento" symbol="ζ" value={zeta} min={0.1} max={1.2} step={0.05} onChange={setZeta} />
          <ParameterSlider label="ωₙ" symbol="ωₙ" unit=" rad/s" value={omegaN} min={0.5} max={5} step={0.1} onChange={setOmegaN} />
        </GlassPanel>
        <GlassPanel className="lg:col-span-2 space-y-4">
          <p className="text-xs text-zinc-500">Magnitud (dB) vs ω</p>
          <TimeSeriesChart
            time={omegas}
            series={[{ label: '|G| dB', data: magnitudeDb, color: '#22d3ee' }]}
            height={180}
          />
          <p className="text-xs text-zinc-500">Fase (°) vs ω</p>
          <TimeSeriesChart
            time={omegas}
            series={[{ label: '∠G °', data: phaseDeg, color: '#a78bfa' }]}
            height={180}
          />
        </GlassPanel>
      </div>
    </div>
  );
}
