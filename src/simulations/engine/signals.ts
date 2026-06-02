export function linspace(start: number, end: number, n: number): number[] {
  if (n < 2) return [start];
  const step = (end - start) / (n - 1);
  return Array.from({ length: n }, (_, i) => start + i * step);
}

export type WaveformType = 'sin' | 'cos' | 'square' | 'saw' | 'tri';

export function waveform(
  type: WaveformType,
  t: number[],
  freq: number,
  amplitude: number,
  harmonics = 9
): number[] {
  const w = 2 * Math.PI * freq;
  switch (type) {
    case 'sin':
      return t.map((ti) => amplitude * Math.sin(w * ti));
    case 'cos':
      return t.map((ti) => amplitude * Math.cos(w * ti));
    case 'square': {
      const nMax = harmonics | 1 ? harmonics : harmonics + 1;
      return t.map((ti) => {
        let s = 0;
        for (let n = 1; n <= nMax; n += 2) {
          s += (4 * amplitude) / (n * Math.PI) * Math.sin(n * w * ti);
        }
        return s;
      });
    }
    case 'tri':
      return t.map((ti) => {
        let s = 0;
        for (let n = 1; n <= harmonics; n += 2) {
          const sign = ((n - 1) / 2) % 2 === 0 ? 1 : -1;
          s += sign * (8 * amplitude) / (Math.PI * Math.PI * n * n) * Math.sin(n * w * ti);
        }
        return s;
      });
    default:
      return t.map(() => 0);
  }
}

/** Serie de Fourier truncada para onda cuadrada */
export function squareFourier(t: number[], T: number, N: number, amplitude = 1): number[] {
  const w0 = (2 * Math.PI) / T;
  return t.map((ti) => {
    let y = 0;
    for (let n = 1; n <= N; n += 2) {
      y += (4 * amplitude) / (n * Math.PI) * Math.sin(n * w0 * ti);
    }
    return y;
  });
}

export function unitStep(t: number[], t0: number): number[] {
  return t.map((ti) => (ti >= t0 ? 1 : 0));
}

export function discreteConvolve(x: number[], h: number[]): { n: number[]; y: number[] } {
  const yLen = x.length + h.length - 1;
  const y = new Array(yLen).fill(0);
  for (let n = 0; n < yLen; n++) {
    for (let k = 0; k < h.length; k++) {
      const i = n - k;
      if (i >= 0 && i < x.length) y[n] += x[i] * h[k];
    }
  }
  return { n: Array.from({ length: yLen }, (_, i) => i), y };
}

/** Muestreo ideal: impulsos en t = nTs con valor x(nTs) */
export function sampleContinuous(
  t: number[],
  signal: number[],
  sampleRate: number
): { tS: number[]; values: number[]; tRecon: number[]; recon: number[] } {
  const Ts = 1 / sampleRate;
  const tMin = t[0] ?? 0;
  const tMax = t[t.length - 1] ?? 1;
  const tS: number[] = [];
  const values: number[] = [];

  for (let ts = tMin; ts <= tMax; ts += Ts) {
    let idx = 0;
    let best = Infinity;
    for (let i = 0; i < t.length; i++) {
      const d = Math.abs(t[i] - ts);
      if (d < best) {
        best = d;
        idx = i;
      }
    }
    tS.push(ts);
    values.push(signal[idx] ?? 0);
  }

  const tRecon = t;
  const recon = tRecon.map((ti) => {
    let s = 0;
    for (let k = 0; k < tS.length; k++) {
      s += values[k] * sinc((ti - tS[k]) / Ts);
    }
    return s;
  });

  return { tS, values, tRecon, recon };
}

function sinc(x: number): number {
  if (Math.abs(x) < 1e-9) return 1;
  return Math.sin(Math.PI * x) / (Math.PI * x);
}

export function amSignal(
  t: number[],
  fc: number,
  fm: number,
  Ac: number,
  Am: number,
  mu: number
): { carrier: number[]; modulating: number[]; am: number[] } {
  const modulating = t.map((ti) => Am * Math.cos(2 * Math.PI * fm * ti));
  const carrier = t.map((ti) => Ac * Math.cos(2 * Math.PI * fc * ti));
  const am = t.map(
    (ti, i) => (Ac + mu * modulating[i]) * Math.cos(2 * Math.PI * fc * ti)
  );
  return { carrier, modulating, am };
}

/** Contorno de Nyquist simplificado: L(jω) = K / ((jω+1)(jω/ωc+1)) */
export function nyquistContour(
  omegas: number[],
  gain: number,
  omegaC: number
): { re: number[]; im: number[] } {
  const re: number[] = [];
  const im: number[] = [];
  for (const w of omegas) {
    const d1re = 1;
    const d1im = w;
    const d2re = 1;
    const d2im = w / omegaC;
    const denRe = d1re * d2re - d1im * d2im;
    const denIm = d1re * d2im + d1im * d2re;
    const num = gain;
    re.push((num * denRe) / (denRe * denRe + denIm * denIm));
    im.push((-num * denIm) / (denRe * denRe + denIm * denIm));
  }
  return { re, im };
}
