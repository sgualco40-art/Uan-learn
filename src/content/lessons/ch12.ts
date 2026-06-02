import type { LessonContent } from '@/types/lessonContent';

export const ch12Lessons: Record<string, LessonContent> = {
  'ch12-l1': {
    objectives: ['Modelar tanque con capacitancia y resistencia hidráulica.'],
    theory: [{ title: 'Tanque', body: 'A·dh/dt = q_in − h/R. Forma de 1.er orden en el nivel.' }],
    equations: ['τ = R·A', 'h∞ = R·q_in'],
    visual: { id: 'variables-diagram', title: 'Fluido', caption: 'Nivel h(t).', points: ['q_in', 'q_out = h/R'] },
  },
  'ch12-l2': {
    objectives: ['Usar lab de tanque.'],
    theory: [{ title: 'Lab', body: 'Ajusta R, A y caudal de entrada.' }],
    visual: { id: 'block-diagram', title: 'Lab fluido', caption: 'Cap. 12.', points: ['h(t)'] },
  },
};
