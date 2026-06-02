import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { simulateMSD } from '@/simulations/engine/odeSolver';
import { getPoles } from '@/simulations/engine/transferFunction';

export function SecondOrderLab() {
  const [zeta, setZeta] = useState(0.35);
  const [omegaN, setOmegaN] = useState(2);

  const result = useMemo(() => {
    const m = 1;
    const k = omegaN * omegaN;
    const c = 2 * zeta * omegaN;
    return simulateMSD({
      mass: m,
      damping: c,
      stiffness: k,
      force: k,
      x0: 0,
      v0: 0,
    });
  }, [zeta, omegaN]);

  const poles = getPoles({ gain: 1, zeta, omegaN });

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="cyan">DINA · 2.º orden</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Respuesta de 2.º orden</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Escalón unitario: ẍ + 2ζωₙẋ + ωₙ²x = ωₙ². Equivalente masa–resorte–amortiguador.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <GlassPanel className="lg:col-span-2">
          <TimeSeriesChart
            time={result.time}
            series={[{ label: 'x(t)', data: result.position, color: '#22d3ee' }]}
            height={260}
          />
        </GlassPanel>
        <GlassPanel className="space-y-4">
          <ParameterSlider label="ζ" symbol="ζ" value={zeta} min={0.05} max={1.2} step={0.05} onChange={setZeta} />
          <ParameterSlider label="ωₙ" symbol="rad/s" value={omegaN} min={0.5} max={4} step={0.1} onChange={setOmegaN} />
          <div className="rounded-lg bg-white/5 p-3 text-xs text-zinc-400">
            <p>ζ = {result.zeta.toFixed(3)}</p>
            <p>ωₙ = {result.omegaN.toFixed(3)} rad/s</p>
            <p className="mt-2">
              Polos:{' '}
              {poles.map((p, i) => (
                <span key={i} className="font-mono text-accent-violet">
                  {p.re.toFixed(2)}
                  {p.im >= 0 ? '+' : ''}
                  {p.im.toFixed(2)}j{' '}
                </span>
              ))}
            </p>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
