import type { LessonContent } from '@/types/lessonContent';

export const ch02Lessons: Record<string, LessonContent> = {
  'ch02-l1': {
    objectives: [
      'Aplicar leyes de masa, fricción viscosa y resorte.',
      'Usar convenciones de fuerza y desplazamiento.',
    ],
    theory: [
      {
        title: 'Masa',
        body: 'Relaciona fuerza neta y aceleración: F = m·a. En términos de desplazamiento x: F = m·ẍ.',
      },
      {
        title: 'Fricción viscosa',
        body: 'Fuerza proporcional a la velocidad: F = c·ẋ. Disipa energía del sistema.',
      },
      {
        title: 'Resorte',
        body: 'Fuerza proporcional al desplazamiento: F = k·x. Almacena energía potencial elástica.',
      },
    ],
    equations: ['F_m = m·ẍ', 'F_c = c·ẋ', 'F_k = k·x'],
    visual: {
      id: 'mechanical-elements',
      title: 'Elementos translacionales',
      caption: 'Símbolos y ecuaciones constitutivas.',
      points: ['m — inercia', 'c — amortiguador', 'k — resorte'],
    },
  },
  'ch02-l2': {
    objectives: [
      'Dibujar diagramas de cuerpo libre.',
      'Aplicar D’Alembert y leyes de interconexión.',
    ],
    theory: [
      {
        title: 'D’Alembert',
        body: 'La suma de fuerzas aplicadas más la fuerza de inercia (−m·ẍ) es cero en forma equivalente estática. Facilita escribir ecuaciones en nodos.',
      },
      {
        title: 'Fuerzas de reacción',
        body: 'En conexiones rígidas, acción y reacción tienen igual magnitud y sentido opuesto.',
      },
      {
        title: 'Desplazamientos relativos',
        body: 'El alargamiento del resorte puede ser x₁ − x₂ si los cuerpos se mueven en nodos distintos.',
      },
    ],
    visual: {
      id: 'fbd-forces',
      title: 'Diagrama de cuerpo libre',
      caption: 'Masa con resorte, amortiguador y fuerza externa F(t).',
      points: ['F(t) entrada', 'c·ẋ opone velocidad', 'k·x restaura posición', 'm·ẍ inercia'],
    },
  },
  'ch02-l3': {
    objectives: [
      'Obtener la EDO del sistema masa–resorte–amortiguador.',
      'Identificar orden del sistema y condiciones iniciales.',
    ],
    theory: [
      {
        title: 'Ecuación del movimiento',
        body: 'Aplicando D’Alembert a una masa conectada a resorte y amortiguador: m·ẍ + c·ẋ + k·x = F(t).',
      },
      {
        title: 'Segundo orden',
        body: 'Dos condiciones iniciales (x₀, v₀) definen la solución. La respuesta libre depende de ζ y ωₙ.',
      },
      {
        title: 'Forma estándar',
        body: 'Dividiendo por m: ẍ + (c/m)ẋ + (k/m)x = F/m. Se introducen ωₙ = √(k/m) y ζ = c/(2√(km)).',
      },
    ],
    equations: ['m·ẍ + c·ẋ + k·x = F(t)', 'ωₙ = √(k/m)', 'ζ = c / (2√(km))'],
    visual: {
      id: 'msd-equation',
      title: 'Modelo MSD',
      caption: 'Sistema de segundo orden más común en el curso.',
      points: ['2 estados: x, ẋ', 'Entrada: F(t)', 'Salida típica: x(t)'],
    },
  },
  'ch02-l4': {
    objectives: [
      'Simular m·ẍ + c·ẋ + k·x = F con parámetros variables.',
      'Relacionar ζ con la forma de la respuesta.',
    ],
    theory: [
      {
        title: 'Simulación numérica',
        body: 'El laboratorio integra la ecuación con RK4. Compara respuestas al cambiar m, c y k sin resolver a mano cada caso.',
      },
      {
        title: 'Interpretación de ζ',
        body: 'ζ < 1: oscilatorio subamortiguado. ζ = 1: crítico. ζ > 1: sobreamortiguado sin oscilación.',
      },
    ],
    equations: ['m·ẍ + c·ẋ + k·x = F'],
    visual: {
      id: 'msd-equation',
      title: 'Laboratorio interactivo',
      caption: 'Abre la pestaña Lab para ajustar parámetros en vivo.',
      points: ['Sliders m, c, k', 'Gráficas x(t) y v(t)', 'Métricas ζ y ωₙ'],
    },
  },
};
