import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { discreteConvolve } from '@/simulations/engine/signals';

function rectPulse(len: number, start: number, width: number): number[] {
  return Array.from({ length: len }, (_, n) => (n >= start && n < start + width ? 1 : 0));
}

export function ConvolutionLab() {
  const [len, setLen] = useState(12);
  const [hStart, setHStart] = useState(2);
  const [hWidth, setHWidth] = useState(3);

  const x = useMemo(() => rectPulse(len, 2, 4), [len]);
  const h = useMemo(() => rectPulse(len, hStart, hWidth), [len, hStart, hWidth]);
  const { n, y } = useMemo(() => discreteConvolve(x, h), [x, h]);

  const nX = Array.from({ length: len }, (_, i) => i);

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="amber">Señales · Cap. 2</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Convolución discreta</h1>
        <p className="mt-2 text-sm text-zinc-400">y[n] = Σ x[k]·h[n−k] — respuesta de un sistema LTI.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <GlassPanel>
          <p className="mb-2 text-xs text-zinc-500">Entrada x[n]</p>
          <TimeSeriesChart time={nX} series={[{ label: 'x', data: x, color: '#22d3ee' }]} height={140} />
        </GlassPanel>
        <GlassPanel>
          <p className="mb-2 text-xs text-zinc-500">Respuesta al impulso h[n]</p>
          <TimeSeriesChart time={nX} series={[{ label: 'h', data: h, color: '#a78bfa' }]} height={140} />
        </GlassPanel>
        <GlassPanel>
          <p className="mb-2 text-xs text-zinc-500">Salida y[n] = x * h</p>
          <TimeSeriesChart time={n} series={[{ label: 'y', data: y, color: '#fbbf24' }]} height={140} />
        </GlassPanel>
      </div>
      <GlassPanel className="space-y-4">
        <ParameterSlider label="Longitud" symbol="N" value={len} min={6} max={16} step={1} onChange={setLen} />
        <ParameterSlider label="Inicio h" symbol="n₀" value={hStart} min={0} max={6} step={1} onChange={setHStart} />
        <ParameterSlider label="Ancho h" symbol="M" value={hWidth} min={1} max={6} step={1} onChange={setHWidth} />
      </GlassPanel>
    </div>
  );
}
