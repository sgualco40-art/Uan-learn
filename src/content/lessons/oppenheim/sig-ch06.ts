import type { LessonContent } from '@/types/lessonContent';

export const sigCh06Lessons: Record<string, LessonContent> = {
  'sig-ch06-l1': {
    objectives: [
      'Graficar |H(jω)| y ∠H(jω).',
      'Relacionar fase con retardo de tiempo.',
    ],
    theory: [
      {
        title: 'Respuesta en frecuencia',
        body: 'H(jω) = |H|e^{j∠H}. La magnitud indica ganancia por frecuencia; la fase, desfase temporal.',
      },
      {
        title: 'Fase lineal vs no lineal',
        body: 'Fase lineal implica retardo constante (sin distorsión de forma). Fase no lineal distorsiona la forma de onda.',
      },
    ],
    equations: ['H(jω) = |H(jω)| e^{j∠H(jω)}'],
    visual: {
      id: 'mag-phase',
      title: 'Bode conceptual',
      caption: 'Magnitud y fase vs ω.',
      points: ['|H| dB', '∠H rad', 'Fase lineal'],
    },
  },
  'sig-ch06-l2': {
    objectives: [
      'Definir group delay τ_g(ω) = −d∠H/dω.',
      'Trazar diagramas de Bode de sistemas racionales.',
    ],
    theory: [
      {
        title: 'Group delay',
        body: 'Mide el retardo local de paquetes sinusoidales. Fase no lineal produce group delay variable.',
      },
      {
        title: 'Bode',
        body: '20 log₁₀|H| en dB vs log ω; fase en grados. Pendientes: −20 dB/dec por polo, +20 por cero.',
      },
    ],
    equations: ['τ_g(ω) = −d∠H(ω)/dω'],
    visual: {
      id: 'bode',
      title: 'Diagrama de Bode',
      caption: 'Magnitud y fase en escala log.',
      points: ['Polo en −20 dB/dec', 'Cero en +20 dB/dec', 'Group delay'],
    },
  },
  'sig-ch06-l3': {
    objectives: [
      'Caracterizar sistemas de 1.er y 2.º orden.',
      'Contrastar filtros ideales vs reales.',
    ],
    theory: [
      {
        title: 'Primer orden',
        body: 'H(s) = 1/(τs+1): paso bajo con corte ω_c ≈ 1/τ. Respuesta al escalón exponencial.',
      },
      {
        title: 'Segundo orden',
        body: 'ω_n, ζ definen sobreamortiguado, crítico o subamortiguado. Pico de resonancia en |H| si ζ < 1/√2.',
      },
    ],
    equations: ['H(s) = ω_n²/(s² + 2ζω_n s + ω_n²)'],
    visual: {
      id: 'order12',
      title: '1.er y 2.º orden',
      caption: 'Formas típicas de |H|.',
      points: ['τ de 1.er orden', 'ζ y ω_n', 'Filtro ideal vs RC'],
    },
  },
};
