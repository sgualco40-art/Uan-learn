import type { LessonContent } from '@/types/lessonContent';

export const ch03Lessons: Record<string, LessonContent> = {
  'ch03-l1': {
    objectives: [
      'Escribir modelos en forma de variables de estado.',
      'Identificar vector de estado y dimensiones.',
    ],
    theory: [
      {
        title: 'Forma general',
        body: 'ẋ = A·x + B·u combina todas las ecuaciones de primer orden en un vector x. Cada estado es una variable que almacena información dinámica.',
      },
      {
        title: 'Salida',
        body: 'y = C·x + D·u relaciona estados con la variable medida. D es distinto de cero si hay camino directo entrada–salida.',
      },
      {
        title: 'Ventajas',
        body: 'Unifica dominios, facilita simulación numérica y extensión a sistemas de orden superior y MIMO.',
      },
    ],
    equations: ['ẋ = A x + B u', 'y = C x + D u'],
    visual: {
      id: 'state-space',
      title: 'Espacio de estados',
      caption: 'Representación matricial del Capítulo 3.',
      points: ['x: vector de estado', 'u: entrada', 'y: salida'],
    },
  },
  'ch03-l2': {
    objectives: [
      'Obtener ecuación entrada–salida de orden n.',
      'Reducir sistemas de EDO acopladas.',
    ],
    theory: [
      {
        title: 'Función de transferencia implícita',
        body: 'Al eliminar estados internos se obtiene G(s) = Y(s)/U(s), relación directa entre Laplace de entrada y salida con condiciones iniciales cero.',
      },
      {
        title: 'Comparación con estado',
        body: 'La forma E/S es compacta para un solo par entrada–salida; el estado conserva estructura interna para simulación y control.',
      },
    ],
    equations: ['aₙ y⁽ⁿ⁾ + … + a₀ y = bₘ u⁽ᵐ⁾ + … + b₀ u'],
    visual: {
      id: 'state-space',
      title: 'Dos formas del mismo sistema',
      caption: 'E/S vs estado según el objetivo del análisis.',
      points: ['E/S: una ecuación', 'Estado: n ecuaciones de 1.er orden'],
    },
  },
  'ch03-l3': {
    objectives: [
      'Usar notación matricial para sistemas de varios grados de libertad.',
    ],
    theory: [
      {
        title: 'Formulación matricial',
        body: 'Para sistemas con varias masas o circuitos acoplados, M·ẍ + C·ẋ + K·x = F se escribe en bloques con matrices de inercia, amortiguamiento y rigidez.',
      },
      {
        title: 'Simulación',
        body: 'Los mismos métodos numéricos (RK4) aplican al vector de estado de dimensión mayor.',
      },
    ],
    equations: ['ẋ = A x + B u', 'dim(x) = orden del sistema'],
    visual: {
      id: 'state-space',
      title: 'Matrices A, B, C, D',
      caption: 'Base para herramientas tipo MATLAB/Simulink.',
      points: ['A: dinámica interna', 'B: acoplamiento entrada', 'C: observación'],
    },
  },
};
