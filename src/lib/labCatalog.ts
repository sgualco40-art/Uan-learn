export type LabCourseTag = 'dina' | 'signals' | 'both';

export interface LabEntry {
  id: string;
  title: string;
  description: string;
  course: LabCourseTag;
  chapter?: string;
}

export const labCatalog: LabEntry[] = [
  { id: 'mass-spring-damper', title: 'Masa–resorte–amortiguador', description: 'mẍ + cẋ + kx = F', course: 'dina', chapter: 'Cap. 2' },
  { id: 'second-order', title: 'Respuesta 2.º orden', description: 'ζ y ωₙ ante escalón', course: 'dina', chapter: 'Cap. 3' },
  { id: 'phase-portrait', title: 'Plano de fase', description: 'Trayectoria (x, ẋ)', course: 'dina', chapter: 'Cap. 3' },
  { id: 'energy-msd', title: 'Energía mecánica', description: 'Cinética y potencial', course: 'dina', chapter: 'Cap. 2' },
  { id: 'first-order', title: 'Primer orden', description: 'τẏ + y = Ku', course: 'dina', chapter: 'Cap. 4' },
  { id: 'block-diagram', title: 'Diagramas de bloques', description: 'Editor React Flow', course: 'both', chapter: 'Cap. 4' },
  { id: 'mechanical-electrical-analogy', title: 'Analogía mecánico–eléctrica', description: 'm, c, k ↔ L, R, C', course: 'dina', chapter: 'Cap. 6' },
  { id: 'bode-plot', title: 'Diagrama de Bode', description: 'Magnitud y fase vs ω', course: 'both', chapter: 'Cap. 8' },
  { id: 'pole-zero', title: 'Polos y ceros', description: 'Plano s', course: 'both', chapter: 'Cap. 8' },
  { id: 'linearization', title: 'Linearización', description: 'Tangente vs no lineal', course: 'dina', chapter: 'Cap. 9' },
  { id: 'motor-dc', title: 'Motor DC', description: 'ω(t) ante V', course: 'dina', chapter: 'Cap. 10' },
  { id: 'thermal', title: 'Sistema térmico', description: 'T(t) RC térmico', course: 'dina', chapter: 'Cap. 11' },
  { id: 'fluid', title: 'Tanque hidráulico', description: 'Nivel h(t)', course: 'dina', chapter: 'Cap. 12' },
  { id: 'root-locus', title: 'Lugar de raíces', description: 'Polos vs K', course: 'both', chapter: 'Cap. 14' },
  { id: 'pid', title: 'Control P', description: 'Lazo cerrado MSD', course: 'dina', chapter: 'Cap. 15' },
  { id: 'signal-waveforms', title: 'Formas de onda', description: 'Senos, cuadrada, triangular', course: 'signals', chapter: 'Cap. 1' },
  { id: 'signal-convolution', title: 'Convolución DT', description: 'x[n] * h[n]', course: 'signals', chapter: 'Cap. 2' },
  { id: 'fourier-series', title: 'Serie de Fourier', description: 'Onda cuadrada', course: 'signals', chapter: 'Cap. 3' },
  { id: 'sampling', title: 'Muestreo', description: 'Aliasing y reconstrucción', course: 'signals', chapter: 'Cap. 7' },
  { id: 'am-modulation', title: 'Modulación AM', description: 'Portadora y mensaje', course: 'signals', chapter: 'Cap. 8' },
  { id: 'nyquist', title: 'Nyquist', description: 'Contorno L(jω)', course: 'signals', chapter: 'Cap. 11' },
];

export function labsForCourse(tag: LabCourseTag | 'all'): LabEntry[] {
  if (tag === 'all') return labCatalog;
  return labCatalog.filter((l) => l.course === tag || l.course === 'both');
}
