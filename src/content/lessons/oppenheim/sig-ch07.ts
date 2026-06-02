import type { LessonContent } from '@/types/lessonContent';

export const sigCh07Lessons: Record<string, LessonContent> = {
  'sig-ch07-l1': {
    objectives: [
      'Enunciar el teorema de muestreo de Nyquist–Shannon.',
      'Explicar reconstrucción con filtro paso bajo ideal.',
    ],
    theory: [
      {
        title: 'Muestreo ideal',
        body: 'x_s(t) = x(t)Σδ(t−nT_s). En frecuencia, copias de X(jω) separadas por ω_s = 2π/T_s.',
      },
      {
        title: 'Teorema de muestreo',
        body: 'Si x(t) es banda limitada a |ω| < ω_N y ω_s > 2ω_N, se puede recuperar x(t) exactamente con filtro paso bajo ω_s/2.',
      },
    ],
    equations: ['ω_s > 2ω_N', 'T_s = 1/f_s'],
    visual: {
      id: 'sampling',
      title: 'Muestreo',
      caption: 'Réplicas espectrales sin solapamiento.',
      points: ['ω_s', 'ω_N', 'Reconstrucción'],
    },
  },
  'sig-ch07-l2': {
    objectives: [
      'Identificar aliasing cuando ω_s ≤ 2ω_N.',
      'Predecir frecuencia aparente tras submuestreo.',
    ],
    theory: [
      {
        title: 'Aliasing',
        body: 'Solapamiento de réplicas hace indistinguibles dos frecuencias: la componente se pliega a baja frecuencia.',
      },
      {
        title: 'Práctica',
        body: 'Filtro anti-aliasing antes del ADC limita ω_N. En audio, f_s = 44.1 kHz para banda audible.',
      },
    ],
    equations: ['f_alias = |f − k·f_s| (mínimo k entero)'],
    visual: {
      id: 'aliasing',
      title: 'Aliasing',
      caption: 'Réplicas superpuestas en |ω| > ω_s/2.',
      points: ['Submuestreo', 'Plegado', 'Anti-aliasing'],
    },
  },
  'sig-ch07-l3': {
    objectives: [
      'Describir cadena C/D → H(z) → D/C.',
      'Comparar procesamiento DT de señales CT.',
    ],
    theory: [
      {
        title: 'Procesamiento DT de CT',
        body: 'Muestrear, filtrar en discreto (equivalente a H(e^{jΩ})), reconstruir. La respuesta global depende de H(z) y T_s.',
      },
      {
        title: 'Aplicaciones',
        body: 'Ecualizadores digitales, diferenciadores discretos, retardo de media muestra (cap. 7.4.2).',
      },
    ],
    equations: ['x[n] = x_c(nT_s)', 'y_c(t) = Σ y[n] sinc((t−nT_s)/T_s)'],
    visual: {
      id: 'dt-ct-chain',
      title: 'Cadena híbrida',
      caption: 'CT → DT → CT.',
      points: ['ADC', 'Filtro digital', 'DAC'],
    },
  },
};
