import type { LessonContent } from '@/types/lessonContent';

export const sigCh03Lessons: Record<string, LessonContent> = {
  'sig-ch03-l1': {
    objectives: [
      'Calcular coeficientes a_k de la serie de Fourier CT.',
      'Identificar armónicos y espectro de líneas.',
    ],
    theory: [
      {
        title: 'Serie de Fourier CT',
        body: 'x(t) = Σ a_k e^{jkω₀t}, ω₀ = 2π/T. Los a_k son proyecciones sobre exponenciales complejas ortogonales en un periodo.',
      },
      {
        title: 'Convergencia',
        body: 'En discontinuidades, la serie converge al punto medio. Gibbs muestra rizos cerca de saltos.',
      },
    ],
    equations: ['a_k = (1/T) ∫_T x(t) e^{-jkω₀t} dt', 'x(t) = Σ a_k e^{jkω₀t}'],
    visual: {
      id: 'fourier-series-ct',
      title: 'Espectro de líneas',
      caption: 'Magnitud |a_k| vs k.',
      points: ['ω₀ fundamental', 'Armónicos', 'Simetría par/impar'],
    },
  },
  'sig-ch03-l2': {
    objectives: [
      'Obtener coeficientes a_k en tiempo discreto periódico.',
      'Relacionar frecuencia digital Ω = 2πk/N.',
    ],
    theory: [
      {
        title: 'Serie DT',
        body: 'x[n] periódica con periodo N: x[n] = Σ a_k e^{jkΩ₀n}, Ω₀ = 2π/N. Solo N coeficientes distintos por periodo.',
      },
      {
        title: 'Propiedades',
        body: 'Multiplicación en tiempo ↔ convolución de coeficientes (con periodicidad en k).',
      },
    ],
    equations: ['a_k = (1/N) Σ_{n=<N>} x[n] e^{-jkΩ₀n}'],
    visual: {
      id: 'fourier-series-dt',
      title: 'Serie DT',
      caption: 'k = 0 … N−1 en un periodo.',
      points: ['Periodo N', 'Ω₀', 'Espectro periódico'],
    },
  },
  'sig-ch03-l3': {
    objectives: [
      'Diseñar filtros paso bajo/alto ideales.',
      'Interpretar respuesta LTI a componentes senoidales.',
    ],
    theory: [
      {
        title: 'Filtrado',
        body: 'Un LTI amplifica o atenúa cada armónico según |H(jkω₀)|. Filtros ideales cortan bandas de frecuencia.',
      },
      {
        title: 'Ejemplos RC',
        body: 'Circuitos RC de primer orden aproximan filtros paso bajo/paso alto con rolloff de 20 dB/decada.',
      },
    ],
    equations: ['Y(jω) = H(jω) X(jω)'],
    visual: {
      id: 'filtering',
      title: 'Filtrado selectivo',
      caption: 'Entrada rica en frecuencias → salida filtrada.',
      points: ['Paso bajo', 'Paso alto', 'RC real'],
    },
  },
};
