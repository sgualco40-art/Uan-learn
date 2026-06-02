import type { LessonContent } from '@/types/lessonContent';

export const ch09Lessons: Record<string, LessonContent> = {
  'ch09-l1': {
    objectives: ['Linearizar una ley de elemento alrededor de un punto de operación.'],
    theory: [
      {
        title: 'Idea',
        body: 'Un sistema no lineal se aproxima por una recta tangente en el punto de operación (x₀, y₀). Válido para perturbaciones pequeñas.',
      },
    ],
    equations: ['y ≈ y₀ + (dy/dx)|₀ · (x − x₀)'],
    visual: { id: 'first-order-response', title: 'Tangent line', caption: 'Aproximación local.', points: ['Punto de operación', 'Pendiente = ganancia local'] },
  },
  'ch09-l2': {
    objectives: ['Comparar respuesta no lineal vs modelo linealizado.'],
    theory: [{ title: 'Validación', body: 'Si la excitación es grande, el modelo lineal pierde precisión.' }],
    visual: { id: 'msd-equation', title: 'Lab', caption: 'Simula y = a·x².', points: ['Curva real', 'Recta tangente'] },
  },
  'ch09-l3': {
    objectives: ['Usar el laboratorio de linearización.'],
    theory: [{ title: 'Lab', body: 'Ajusta x₀ y observa el error entre ambas respuestas.' }],
    visual: { id: 'first-order-response', title: 'Linearización', caption: 'Pestaña Lab.', points: ['Sliders x₀, a'] },
  },
};
