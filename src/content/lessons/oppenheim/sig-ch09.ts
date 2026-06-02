import type { LessonContent } from '@/types/lessonContent';

export const sigCh09Lessons: Record<string, LessonContent> = {
  'sig-ch09-l1': {
    objectives: [
      'Definir X(s) = ∫ x(t)e^{-st} dt con s = σ + jω.',
      'Determinar región de convergencia (ROC).',
    ],
    theory: [
      {
        title: 'Transformada de Laplace',
        body: 'Generaliza la FT para señales no absolutamente integrables y condiciones iniciales. ROC: banda vertical en plano s.',
      },
      {
        title: 'Causalidad y estabilidad',
        body: 'Sistema causal LTI: ROC a la derecha del polo más a la derecha. BIBO estable: ROC incluye eje jω.',
      },
    ],
    equations: ['X(s) = ∫_{−∞}^{∞} x(t) e^{-st} dt'],
    visual: {
      id: 'laplace',
      title: 'Plano s',
      caption: 'ROC sombreada excluye polos.',
      points: ['σ + jω', 'ROC', 'Polo'],
    },
  },
  'sig-ch09-l2': {
    objectives: [
      'Ubicar polos y ceros de H(s).',
      'Evaluar |H(jω)| geométricamente desde polos/ceros.',
    ],
    theory: [
      {
        title: 'Polos y ceros',
        body: 'H(s) = K Π(s−z_i)/Π(s−p_i). Polos en Re(s)>0 → inestable. Cercanía al eje jω domina resonancias.',
      },
      {
        title: 'Evaluación geométrica',
        body: '|H(jω)| proporcional a producto de distancias a ceros / polos en el plano s.',
      },
    ],
    equations: ['H(s) = K · Π(s−z_i) / Π(s−p_i)'],
    visual: {
      id: 'pole-zero-s',
      title: 'Mapa polos-ceros',
      caption: 'Contribución de cada polo/cero a |H|.',
      points: ['Cero', 'Polo', 'Eje jω'],
    },
  },
  'sig-ch09-l3': {
    objectives: [
      'Construir diagramas de bloques en s.',
      'Obtener H(s) de interconexiones serie/paralelo/retroalimentación.',
    ],
    theory: [
      {
        title: 'Álgebra de bloques',
        body: 'Serie: H = H₁H₂. Paralelo: H = H₁+H₂. Retroalimentación: H = G/(1±GH) según signo.',
      },
      {
        title: 'EDO ↔ H(s)',
        body: 'Coeficientes de la EDO definen polinomios numerador y denominador de H(s).',
      },
    ],
    equations: ['H = G/(1 + GH) (retroalimentación negativa)'],
    visual: {
      id: 'block-s',
      title: 'Bloques en s',
      caption: 'Suma, ganancia, integrador 1/s.',
      points: ['Serie', 'Paralelo', 'Lazo'],
    },
  },
};
