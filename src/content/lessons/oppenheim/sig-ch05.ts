import type { LessonContent } from '@/types/lessonContent';

export const sigCh05Lessons: Record<string, LessonContent> = {
  'sig-ch05-l1': {
    objectives: [
      'Definir X(e^{jΩ}) para señales aperiódicas DT.',
      'Reconocer periodicidad 2π de la DTFT.',
    ],
    theory: [
      {
        title: 'DTFT',
        body: 'X(e^{jΩ}) = Σ x[n] e^{-jΩn}. La transformada es periódica en Ω con periodo 2π.',
      },
      {
        title: 'Interpretación',
        body: 'Es el análogo de la FT para secuencias no periódicas; la DFT muestrea la DTFT en N puntos.',
      },
    ],
    equations: ['X(e^{jΩ}) = Σ x[n] e^{-jΩn}'],
    visual: {
      id: 'dtft',
      title: 'DTFT',
      caption: 'Espectro continuo y periódico en Ω.',
      points: ['Ω ∈ [−π, π]', 'Periódico 2π', 'Enlace con DFT'],
    },
  },
  'sig-ch05-l2': {
    objectives: [
      'Aplicar desplazamiento, reversión y Parseval en DT.',
      'Relacionar diferencias en tiempo con filtros en frecuencia.',
    ],
    theory: [
      {
        title: 'Propiedades',
        body: 'x[n−n₀] ↔ e^{-jΩn₀}X(e^{jΩ}). Acumulación ↔ división por (1−e^{-jΩ}). Parseval: Σ|x[n]|² = (1/2π)∫|X|²dΩ.',
      },
      {
        title: 'Convolución DT',
        body: 'x[n]*h[n] ↔ X(e^{jΩ})H(e^{jΩ}) en el mismo sentido que en CT.',
      },
    ],
    equations: ['Σ |x[n]|² = (1/2π) ∫_{−π}^{π} |X(e^{jΩ})|² dΩ'],
    visual: {
      id: 'dtft-props',
      title: 'Propiedades DTFT',
      caption: 'Tabla de propiedades Oppenheim cap. 5.',
      points: ['Desplazamiento', 'Convolución', 'Parseval'],
    },
  },
  'sig-ch05-l3': {
    objectives: [
      'Explicar dualidad entre DTFT y serie de Fourier CT.',
      'Comparar dominios CT y DT.',
    ],
    theory: [
      {
        title: 'Dualidad',
        body: 'Relaciones simétricas entre pares de transformadas y dominios; útil para memorizar y derivar propiedades.',
      },
      {
        title: 'EED y DTFT',
        body: 'H(e^{jΩ}) de un sistema racional desde coeficientes de la ecuación en diferencias.',
      },
    ],
    equations: ['H(e^{jΩ}) = Y(e^{jΩ})/X(e^{jΩ})'],
    visual: {
      id: 'duality',
      title: 'Dualidad',
      caption: 'CT ↔ DT en transformadas.',
      points: ['FT ↔ DTFT', 'Serie ↔ DFT', 'Simetrías'],
    },
  },
};
