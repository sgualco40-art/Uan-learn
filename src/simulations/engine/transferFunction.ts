/** G(s) = K·ωn² / (s² + 2ζωn·s + ωn²) */
export interface SecondOrderParams {
  gain: number;
  zeta: number;
  omegaN: number;
}

export function getPoles({ zeta, omegaN }: SecondOrderParams): { re: number; im: number }[] {
  if (zeta >= 1) {
    const s1 = -zeta * omegaN + omegaN * Math.sqrt(zeta * zeta - 1);
    const s2 = -zeta * omegaN - omegaN * Math.sqrt(zeta * zeta - 1);
    return [
      { re: s1, im: 0 },
      { re: s2, im: 0 },
    ];
  }
  const sigma = -zeta * omegaN;
  const wd = omegaN * Math.sqrt(1 - zeta * zeta);
  return [
    { re: sigma, im: wd },
    { re: sigma, im: -wd },
  ];
}

export function evaluateFrequencyResponse(
  params: SecondOrderParams,
  omegas: number[]
): { magnitudeDb: number[]; phaseDeg: number[] } {
  const { gain: K, zeta, omegaN } = params;
  const magnitudeDb: number[] = [];
  const phaseDeg: number[] = [];

  for (const w of omegas) {
    const num = K * omegaN * omegaN;
    const denRe = omegaN * omegaN - w * w;
    const denIm = 2 * zeta * omegaN * w;
    const denMag = Math.sqrt(denRe * denRe + denIm * denIm);
    const mag = num / Math.max(denMag, 1e-12);
    const phase = (-Math.atan2(denIm, denRe) * 180) / Math.PI;
    magnitudeDb.push(20 * Math.log10(Math.max(mag, 1e-12)));
    phaseDeg.push(phase);
  }

  return { magnitudeDb, phaseDeg };
}
