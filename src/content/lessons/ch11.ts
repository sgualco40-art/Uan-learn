import type { LessonContent } from '@/types/lessonContent';

export const ch11Lessons: Record<string, LessonContent> = {
  'ch11-l1': {
    objectives: ['Identificar capacitancia y resistencia térmica.'],
    theory: [{ title: 'Elementos', body: 'C almacena energía térmica; R disipa hacia el ambiente.' }],
    visual: { id: 'first-order-response', title: 'RC térmico', caption: 'Análogo a 1.er orden.', points: ['τ = R·C'] },
  },
  'ch11-l2': {
    objectives: ['Simular temperatura vs tiempo.'],
    theory: [{ title: 'Lab térmico', body: 'T(t) hacia T∞ con τ, T₀ y ambiente.' }],
    visual: { id: 'first-order-response', title: 'Lab', caption: 'Cap. 11.', points: ['Escalón en T∞'] },
  },
};
