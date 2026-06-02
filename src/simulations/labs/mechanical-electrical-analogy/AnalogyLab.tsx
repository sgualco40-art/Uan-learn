import { useMemo, useState } from 'react';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Badge } from '@/components/ui/Badge';
import { ParameterSlider } from '@/simulations/shared/ParameterSlider';
import { TimeSeriesChart } from '@/simulations/shared/TimeSeriesChart';
import { simulateMSD } from '@/simulations/engine/odeSolver';

/** Analogía: m↔L, c↔R, k↔1/C — excitación escalón en fuerza/voltaje */
export function AnalogyLab() {
  const [m, setM] = useState(2);
  const [c, setC] = useState(4);
  const [k, setK] = useState(20);
  const [force, setForce] = useState(10);
  const [tick, setTick] = useState(0);

  const L = m;
  const R = c;
  const C = 1 / k;
  const V = force;

  const mech = useMemo(
    () =>
      simulateMSD(
        { mass: m, damping: c, stiffness: k, force, x0: 0, v0: 0 },
        6,
        0.01
      ),
    [m, c, k, force, tick]
  );

  const elec = useMemo(
    () =>
      simulateMSD(
        { mass: L, damping: R, stiffness: 1 / C, force: V, x0: 0, v0: 0 },
        6,
        0.01
      ),
    [L, R, C, V, tick]
  );

  const mechNorm = mech.position.map((x) => x / (mech.position[mech.position.length - 1] || 1));
  const elecNorm = elec.position.map((x) => x / (elec.position[elec.position.length - 1] || 1));

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="cyan">Cap. 5–6 · Analogías</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">Mecánico ↔ Eléctrico</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Misma estructura matemática: <span className="font-mono text-accent-cyan">m·ẍ+c·ẋ+k·x=F</span>{' '}
          ↔ <span className="font-mono text-accent-violet">L·q̈+R·q̇+q/C=V</span>
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <GlassPanel className="space-y-4">
          <h2 className="text-sm font-semibold text-accent-cyan">Mecánico</h2>
          <ParameterSlider label="Masa" symbol="m" unit=" kg" value={m} min={0.5} max={5} step={0.1} onChange={setM} />
          <ParameterSlider label="Amort." symbol="c" value={c} min={0.5} max={15} step={0.1} onChange={setC} />
          <ParameterSlider label="Rigidez" symbol="k" unit=" N/m" value={k} min={5} max={50} step={1} onChange={setK} />
          <ParameterSlider label="Fuerza" symbol="F" unit=" N" value={force} min={1} max={20} step={0.5} onChange={setForce} />
        </GlassPanel>
        <GlassPanel className="space-y-2 border-accent-violet/20">
          <h2 className="text-sm font-semibold text-accent-violet">Eléctrico equivalente</h2>
          <p className="font-mono text-sm text-zinc-300">L = {L.toFixed(2)} H</p>
          <p className="font-mono text-sm text-zinc-300">R = {R.toFixed(2)} Ω</p>
          <p className="font-mono text-sm text-zinc-300">C = {C.toFixed(4)} F</p>
          <p className="font-mono text-sm text-zinc-300">V = {V.toFixed(2)} V</p>
          <p className="mt-2 text-xs text-zinc-500">q(t) es análoga a x(t)</p>
        </GlassPanel>
      </div>

      <GlassPanel>
        <TimeSeriesChart
          time={mech.time}
          series={[
            { label: 'x norm (mec)', data: mechNorm, color: '#22d3ee' },
            { label: 'q norm (elec)', data: elecNorm, color: '#a78bfa' },
          ]}
          height={260}
        />
        <p className="mt-2 text-center text-xs text-zinc-500">
          Respuestas normalizadas al valor final — misma forma dinámica
        </p>
      </GlassPanel>

      <button
        type="button"
        className="text-sm text-accent-cyan"
        onClick={() => setTick((t) => t + 1)}
      >
        Recalcular simulación
      </button>
    </div>
  );
}
