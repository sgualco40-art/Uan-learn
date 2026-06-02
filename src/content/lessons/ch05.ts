import type { LessonContent } from '@/types/lessonContent';

export const ch05Lessons: Record<string, LessonContent> = {
  'ch05-l1': {
    objectives: ['Definir variables rotacionales.', 'Aplicar leyes de inercia, fricción y rigidez angular.'],
    theory: [
      {
        title: 'Variables',
        body: 'Torque T, desplazamiento angular θ, velocidad angular ω = θ̇. La inercia J reemplaza a la masa.',
      },
      {
        title: 'Elementos',
        body: 'J·θ̈ = T, fricción T = b·ω, resorte torsional T = k·θ. Engranajes relacionan velocidades y torques.',
      },
    ],
    equations: ['J·θ̈ + b·θ̇ + k·θ = T(t)'],
    visual: {
      id: 'mechanical-elements',
      title: 'Sistema rotacional',
      caption: 'Análogo al modelo translacional del Cap. 2.',
      points: ['J ↔ m', 'b ↔ c', 'k ↔ k translacional'],
    },
  },
  'ch05-l2': {
    objectives: ['Modelar palancas y engranajes.', 'Obtener ecuaciones de movimiento rotacional.'],
    theory: [
      {
        title: 'Palanca',
        body: 'Relaciona desplazamientos y fuerzas en los extremos según la distancia al fulcro.',
      },
      {
        title: 'Engranajes',
        body: 'Transforman torque y velocidad entre ejes. Útiles en sistemas electromecánicos.',
      },
    ],
    visual: {
      id: 'fbd-forces',
      title: 'Torques y reacciones',
      caption: 'DCL rotacional equivalente al translacional.',
      points: ['T aplicado', 'b·ω disipativo', 'k·θ restaurador'],
    },
  },
  'ch05-l3': {
    objectives: ['Comparar modelos translacional y rotacional lado a lado.'],
    theory: [
      {
        title: 'Misma estructura matemática',
        body: 'Segundo orden con inercia, disipación y almacenamiento. Cambian nombres y unidades, no la forma de la EDO.',
      },
    ],
    visual: {
      id: 'msd-equation',
      title: 'Preparación para analogías',
      caption: 'Cap. 6 extiende la idea al dominio eléctrico.',
      points: ['θ(t) como salida', 'ωₙ, ζ definidos igual'],
    },
  },
};
