import type { LessonContent } from '@/types/lessonContent';

export const sigCh11Lessons: Record<string, LessonContent> = {
  'sig-ch11-l1': {
    objectives: [
      'Listar usos de retroalimentación: tracking, compensación, estabilización.',
      'Reconocer riesgo de inestabilidad por realimentación positiva.',
    ],
    theory: [
      {
        title: 'Lazo cerrado',
        body: 'T(s) = G(s)/(1 + G(s)H(s)) en retroalimentación negativa. La realimentación modifica polos del sistema cerrado.',
      },
      {
        title: 'Efectos',
        body: 'Puede reducir error en régimen permanente, aumentar ancho de banda o desestabilizar si el margen es insuficiente.',
      },
    ],
    equations: ['T(s) = G(s)/(1 + G(s)H(s))'],
    visual: {
      id: 'feedback',
      title: 'Lazo cerrado',
      caption: 'Referencia, error, planta G, sensor H.',
      points: ['Negativa', 'Error', 'Sensibilidad'],
    },
  },
  'sig-ch11-l2': {
    objectives: [
      'Trazar lugar de raíces al variar ganancia K.',
      'Aplicar criterio del ángulo y reglas de asintotas.',
    ],
    theory: [
      {
        title: 'Root locus',
        body: 'Locus de polos en lazo cerrado cuando K varía de 0 a ∞. Parte de reglas: ángulos en polos/ceros, puntos de salida.',
      },
      {
        title: 'Diseño',
        body: 'Elegir K para polos deseados (ζ, ω_n) o márgenes de estabilidad.',
      },
    ],
    equations: ['1 + K·G(s)H(s) = 0'],
    visual: {
      id: 'root-locus',
      title: 'Lugar de raíces',
      caption: 'Polos se mueven con K.',
      points: ['K=0', 'K→∞', 'Ángulo ±180°'],
    },
  },
  'sig-ch11-l3': {
    objectives: [
      'Enunciar criterio de Nyquist para estabilidad.',
      'Definir márgenes de ganancia y fase.',
    ],
    theory: [
      {
        title: 'Criterio de Nyquist',
        body: 'El contorno de G(jω) encierra −1 según polos inestables del lazo abierto/cerrado (principio del argumento).',
      },
      {
        title: 'Márgenes',
        body: 'Margen de ganancia: factor hasta cruzar −1 en magnitud. Margen de fase: extra de fase antes de −180°.',
      },
    ],
    equations: ['Encirclements de −1 ↔ polos en RHP del cerrado'],
    visual: {
      id: 'nyquist',
      title: 'Nyquist',
      caption: 'Diagrama polar de G(jω).',
      points: ['−1', 'MG', 'MF'],
    },
  },
};
