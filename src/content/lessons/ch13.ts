import type { LessonContent } from '@/types/lessonContent';

export const ch13Lessons: Record<string, LessonContent> = {
  'ch13-l1': {
    objectives: ['Reducir diagramas de realimentación.'],
    theory: [{ title: 'Lazo cerrado', body: 'T_F = G/(1±GH) para realimentación negativa típica.' }],
    visual: { id: 'block-diagram', title: 'Realimentación', caption: 'Error → controlador → planta.', points: ['Función cerrada'] },
  },
  'ch13-l2': {
    objectives: ['Diseñar con criterio de amortiguamiento.'],
    theory: [{ title: 'Especificaciones', body: 'ζ y ωₙ definen overshoot y rapidez.' }],
    visual: { id: 'state-space', title: 'Especificaciones', caption: 'Relación con polos.', points: ['ζ', 'ωₙ'] },
  },
};
