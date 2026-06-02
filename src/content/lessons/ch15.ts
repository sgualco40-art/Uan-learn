import type { LessonContent } from '@/types/lessonContent';

export const ch15Lessons: Record<string, LessonContent> = {
  'ch15-l1': {
    objectives: ['Aplicar control proporcional P sobre error.'],
    theory: [{ title: 'P', body: 'u = Kp·e. Reduce error estacionario en plantas de 1.er orden; en 2.º orden afecta ζ.' }],
    equations: ['e = r − y', 'F = Kp·e'],
    visual: { id: 'block-diagram', title: 'Control P', caption: 'Lazo de posición.', points: ['Referencia r', 'Salida y'] },
  },
  'ch15-l2': {
    objectives: ['Simular lazo cerrado con Kp.'],
    theory: [{ title: 'Lab PID/P', body: 'MSD con realimentación de posición.' }],
    visual: { id: 'block-diagram', title: 'Lab', caption: 'Ajusta Kp.', points: ['Seguimiento de r=1'] },
  },
};
