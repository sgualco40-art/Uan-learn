import type { LessonContent } from '@/types/lessonContent';

export const sigCh10Lessons: Record<string, LessonContent> = {
  'sig-ch10-l1': {
    objectives: [
      'Definir X(z) = Σ x[n]z^{-n} y su ROC en el plano z.',
      'Usar pares: δ[n], u[n], a^n u[n].',
    ],
    theory: [
      {
        title: 'Transformada Z',
        body: 'Herramienta para EED y sistemas DT. ROC: anillo en el plano z (exterior de círculo, interior, o anillo).',
      },
      {
        title: 'Pares comunes',
        body: 'a^n u[n] ↔ 1/(1−az^{-1}) con ROC |z|>|a|. La elección de ROC define causalidad.',
      },
    ],
    equations: ['X(z) = Σ_{n=−∞}^{∞} x[n] z^{-n}'],
    visual: {
      id: 'z-transform',
      title: 'Plano z',
      caption: 'ROC y región de convergencia.',
      points: ['|z|>|a|', 'Círculo unitario', 'Pares'],
    },
  },
  'sig-ch10-l2': {
    objectives: [
      'Evaluar H(e^{jΩ}) desde polos/ceros en z.',
      'Relacionar estabilidad BIBO con |polos|<1 (causal).',
    ],
    theory: [
      {
        title: 'Respuesta en frecuencia DT',
        body: 'H(e^{jΩ}) = H(z)|_{z=e^{jΩ}} en la circunferencia unitaria si la ROC la incluye.',
      },
      {
        title: 'Estabilidad',
        body: 'Sistema causal estable ⇔ todos los polos dentro del círculo unitario |p_i|<1.',
      },
    ],
    equations: ['H(e^{jΩ}) = H(z)|_{z=e^{jΩ}}'],
    visual: {
      id: 'pole-zero-z',
      title: 'Polos en z',
      caption: 'Unidad |z|=1 y estabilidad.',
      points: ['Dentro del círculo', 'Fase', 'Magnitud'],
    },
  },
  'sig-ch10-l3': {
    objectives: [
      'Implementar EED con retardos z^{-1}.',
      'Distinguir FIR (solo ceros) e IIR (polos).',
    ],
    theory: [
      {
        title: 'EED y H(z)',
        body: 'Σ a_k y[n−k] = Σ b_k x[n−k] → H(z) = B(z)/A(z). FIR: A(z)=1; IIR: polos de A(z).',
      },
      {
        title: 'Diagramas DT',
        body: 'Retardo z^{-1}, sumadores y ganancias implementan cualquier H(z) racional.',
      },
    ],
    equations: ['H(z) = (Σ b_k z^{-k}) / (Σ a_k z^{-k})'],
    visual: {
      id: 'eed-blocks',
      title: 'Bloques DT',
      caption: 'Forma directa I/II.',
      points: ['z^{-1}', 'FIR', 'IIR'],
    },
  },
};
