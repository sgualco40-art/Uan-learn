import type { LessonContent } from '@/types/lessonContent';

export const ch10Lessons: Record<string, LessonContent> = {
  'ch10-l1': {
    objectives: ['Relacionar dominio eléctrico y mecánico en sistemas acoplados.'],
    theory: [{ title: 'Acoplamiento', body: 'Motores, galvanómetros y sensores unen circuitos y mecánica mediante campos magnéticos.' }],
    visual: { id: 'variables-diagram', title: 'Acoplamiento', caption: 'V ↔ T, i ↔ ω.', points: ['Energía en el campo B'] },
  },
  'ch10-l2': {
    objectives: ['Modelar motor DC de primer orden en velocidad.'],
    theory: [{ title: 'Modelo', body: 'J·ω̇ + b·ω = K·V para régimen dinámico simplificado.' }],
    equations: ['J·ω̇ + b·ω = K·V'],
    visual: { id: 'mechanical-elements', title: 'Motor', caption: 'ω(t) ante escalón de V.', points: ['Inercia J', 'Fricción b'] },
  },
  'ch10-l3': {
    objectives: ['Simular respuesta del motor.'],
    theory: [{ title: 'Lab motor DC', body: 'Explora J, b, K y voltaje.' }],
    visual: { id: 'block-diagram', title: 'Lab', caption: 'Cap. 10 lab.', points: ['ω_final ≈ K·V/b'] },
  },
};
