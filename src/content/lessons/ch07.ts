import type { LessonContent } from '@/types/lessonContent';

export const ch07Lessons: Record<string, LessonContent> = {
  'ch07-l1': {
    objectives: ['Usar transformada de Laplace para resolver EDO lineales.'],
    theory: [
      {
        title: 'Dominio s',
        body: 'La transformada convierte derivadas en multiplicaciones por s (con condiciones iniciales). Facilita la solución algebraica.',
      },
    ],
    equations: ['L{ẋ} = sX(s) − x(0)'],
    visual: {
      id: 'modeling-pipeline',
      title: 'De tiempo a s',
      caption: 'Modelo → Laplace → solución → antitransformada.',
      points: ['EDO en t', 'Algebra en s', 'x(t) final'],
    },
  },
  'ch07-l2': {
    objectives: ['Interpretar polos de la transformada.'],
    theory: [
      {
        title: 'Polos y modos',
        body: 'Los polos de Y(s) determinan la forma del transitorio: reales, repetidos o complejos conjugados.',
      },
    ],
    visual: {
      id: 'state-space',
      title: 'Plano complejo',
      caption: 'Se profundiza en el Cap. 8 con el lab de polos.',
      points: ['Re(s) < 0 → estable', 'Im(s) ≠ 0 → oscilación'],
    },
  },
  'ch07-l3': {
    objectives: ['Relacionar entrada escalón y respuesta en s.'],
    theory: [
      {
        title: 'Escalón unitario',
        body: 'U(s) = 1/s. La respuesta Y(s) = G(s)/s para CI cero revela error estacionario y dinámica.',
      },
    ],
    equations: ['U(s) = 1/s', 'Y(s) = G(s)·U(s)'],
    visual: {
      id: 'first-order-response',
      title: 'Respuesta escalón',
      caption: 'Conecta con labs de 1.er y 2.º orden.',
      points: ['Valor final', 'Constante de tiempo'],
    },
  },
};
