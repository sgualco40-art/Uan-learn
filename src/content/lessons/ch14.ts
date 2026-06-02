import type { LessonContent } from '@/types/lessonContent';

export const ch14Lessons: Record<string, LessonContent> = {
  'ch14-l1': {
    objectives: ['Interpretar lugar de raíces al variar ganancia.'],
    theory: [{ title: 'Root locus', body: 'Trayectoria de polos en el plano s cuando K cambia de 0 a ∞.' }],
    visual: { id: 'state-space', title: 'Plano s', caption: 'Estabilidad ↔ semiplano izquierdo.', points: ['Cruces del eje jω'] },
  },
  'ch14-l2': {
    objectives: ['Usar lab lugar de raíces.'],
    theory: [{ title: 'Lab', body: 'Varía K y observa polos de s²+2s+(1+K)=0.' }],
    visual: { id: 'state-space', title: 'Lab', caption: 'Cap. 14–15.', points: ['Ganancia K'] },
  },
};
