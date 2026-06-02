export interface FirstOrderParams {
  tau: number;
  gain: number;
  stepMagnitude: number;
  y0: number;
}

export interface FirstOrderResult {
  time: number[];
  output: number[];
  tau: number;
  gain: number;
}

/** τ·ẏ + y = K·u — entrada escalón de magnitud stepMagnitude */
export function simulateFirstOrder(
  params: FirstOrderParams,
  duration = 6,
  dt = 0.02
): FirstOrderResult {
  const { tau, gain: K, stepMagnitude, y0 } = params;
  const steps = Math.ceil(duration / dt);
  const time: number[] = [];
  const output: number[] = [];

  let y = y0;
  let t = 0;
  const u = stepMagnitude;

  for (let i = 0; i <= steps; i++) {
    time.push(t);
    output.push(y);

    const yDot = (K * u - y) / tau;
    y += yDot * dt;
    t += dt;
  }

  return { time, output, tau, gain: K };
}
