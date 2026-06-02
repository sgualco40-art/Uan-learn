export interface MSDParams {
  mass: number;
  damping: number;
  stiffness: number;
  force: number;
  x0: number;
  v0: number;
}

export interface SimResult {
  time: number[];
  position: number[];
  velocity: number[];
  zeta: number;
  omegaN: number;
}

/** m x'' + c x' + k x = F — integración RK4 */
export function simulateMSD(
  params: MSDParams,
  duration = 8,
  dt = 0.01
): SimResult {
  const { mass: m, damping: c, stiffness: k, force: F, x0, v0 } = params;
  const steps = Math.ceil(duration / dt);
  const time: number[] = [];
  const position: number[] = [];
  const velocity: number[] = [];

  let x = x0;
  let v = v0;
  let t = 0;

  const omegaN = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(m * k));

  const accel = (pos: number, vel: number) => (F - c * vel - k * pos) / m;

  for (let i = 0; i <= steps; i++) {
    time.push(t);
    position.push(x);
    velocity.push(v);

    const k1v = accel(x, v);
    const k1x = v;

    const k2v = accel(x + 0.5 * dt * k1x, v + 0.5 * dt * k1v);
    const k2x = v + 0.5 * dt * k1v;

    const k3v = accel(x + 0.5 * dt * k2x, v + 0.5 * dt * k2v);
    const k3x = v + 0.5 * dt * k2v;

    const k4v = accel(x + dt * k3x, v + dt * k3v);
    const k4x = v + dt * k3v;

    x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
    v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
    t += dt;
  }

  return { time, position, velocity, zeta, omegaN };
}
