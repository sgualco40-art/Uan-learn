import type { LessonContent } from '@/types/lessonContent';

export const sigCh01Lessons: Record<string, LessonContent> = {
  'sig-ch01-l1': {
    objectives: [
      'Distinguir señales de tiempo continuo y discreto.',
      'Calcular energía y potencia de señales.',
    ],
    theory: [
      {
        title: 'Señales CT y DT',
        body: 'Una señal continua x(t) está definida para todo t real; una señal discreta x[n] solo en enteros n. Ambas son la base del análisis en Oppenheim.',
      },
      {
        title: 'Energía y potencia',
        body: 'Señales de energía finita tienen ∫|x(t)|² dt < ∞ (o ∑|x[n]|² en DT). Las de potencia finita tienen valor medio de |x|² acotado, como sinusoides.',
      },
    ],
    equations: ['E = ∫|x(t)|² dt', 'P = lim (1/T) ∫_{-T/2}^{T/2} |x(t)|² dt'],
    visual: {
      id: 'ct-dt-signals',
      title: 'Dominios t y n',
      caption: 'Misma idea física, distinta representación matemática.',
      points: ['x(t) continua', 'x[n] muestreada', 'Transformaciones del eje'],
    },
  },
  'sig-ch01-l2': {
    objectives: [
      'Aplicar desplazamiento, escala y reflexión.',
      'Identificar periodicidad en CT y DT.',
    ],
    theory: [
      {
        title: 'Transformaciones',
        body: 'x(t−t₀) desplaza; x(at) comprime o expande el eje; x(−t) refleja. En DT: x[n−n₀], x[αn] con restricciones enteras.',
      },
    ],
    equations: ['x(t − t₀) desplazamiento', 'x(−t) reflexión temporal'],
    visual: {
      id: 'transforms',
      title: 'Transformaciones básicas',
      caption: 'Cap. 1.2 Oppenheim.',
      points: ['Traslación', 'Escala', 'Espejo'],
    },
  },
  'sig-ch01-l3': {
    objectives: [
      'Clasificar sistemas: memoria, causalidad, estabilidad, linealidad, TI.',
    ],
    theory: [
      {
        title: 'Propiedades',
        body: 'Linealidad: superposición. Invarianza temporal: retrasar entrada retrasa salida. Causalidad: salida no anticipa entrada. BIBO: entrada acotada → salida acotada.',
      },
    ],
    equations: ['T[ax₁ + bx₂] = aT[x₁] + bT[x₂]'],
    visual: {
      id: 'system-props',
      title: 'Clasificación',
      caption: 'Checklist para cualquier sistema.',
      points: ['Lineal', 'TI', 'Causal', 'Estable'],
    },
  },
};
