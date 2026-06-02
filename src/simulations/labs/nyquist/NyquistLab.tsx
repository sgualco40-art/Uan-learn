import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { XYPlotChart } from '@/simulations/shared/XYPlotChart';
import { linspace, nyquistContour } from '@/simulations/engine/signals';

export function NyquistLab() {
  const [gain, setGain] = useState(2);
  const [omegaC, setOmegaC] = useState(3);
  const [omegaHighlight, setOmegaHighlight] = useState(1.2);

  const omegas = useMemo(() => linspace(0.02, 20, 400), []);
  const { re, im } = useMemo(
    () => nyquistContour(omegas, gain, omegaC),
    [omegas, gain, omegaC]
  );

  const highlightIndex = useMemo(() => {
    let best = 0;
    let dMin = Infinity;
    for (let i = 0; i < omegas.length; i++) {
      const d = Math.abs(omegas[i] - omegaHighlight);
      if (d < dMin) {
        dMin = d;
        best = i;
      }
    }
    return best;
  }, [omegas, omegaHighlight]);

  const atPoint = { re: re[highlightIndex] ?? 0, im: im[highlightIndex] ?? 0 };

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="amber">Señales · Cap. 11</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Diagrama de Nyquist</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Contorno de L(jω) al recorrer ω de 0 a ∞. El punto cyan marca la frecuencia ω del
          deslizador.
        </p>
      </div>
      <GlassPanel>
        <p className="mb-2 text-xs text-zinc-500">Plano complejo: parte imaginaria vs parte real</p>
        <XYPlotChart
          x={re}
          y={im}
          xLabel="Re{L(jω)}"
          yLabel="Im{L(jω)}"
          height={300}
          highlightIndex={highlightIndex}
          markers={[{ x: -1, y: 0, label: '−1', color: '#f87171' }]}
        />
        <p className="mt-3 text-center font-mono text-xs text-zinc-400">
          En ω = {omegaHighlight.toFixed(2)} rad/s → Re = {atPoint.re.toFixed(3)}, Im ={' '}
          {atPoint.im.toFixed(3)}
        </p>
      </GlassPanel>
      <GlassPanel className="space-y-4">
        <ParameterSlider
          label="Ganancia"
          symbol="K"
          value={gain}
          min={0.5}
          max={5}
          step={0.1}
          onChange={setGain}
        />
        <ParameterSlider
          label="Polo adicional"
          symbol="ω_c"
          unit=" rad/s"
          value={omegaC}
          min={1}
          max={8}
          step={0.5}
          onChange={setOmegaC}
        />
        <ParameterSlider
          label="Frecuencia marcador"
          symbol="ω"
          unit=" rad/s"
          value={omegaHighlight}
          min={0.05}
          max={15}
          step={0.05}
          onChange={setOmegaHighlight}
        />
      </GlassPanel>
      <p className="text-xs text-zinc-500">
        El círculo rojo en (−1, 0) es el punto crítico del criterio de Nyquist. Mueve ω para ver
        cómo el contorno pasa cerca de ese punto al cambiar K o ω_c.
      </p>
    </div>
  );
}
