import type { LessonContent } from '@/types/lessonContent';

export const ch01Lessons: Record<string, LessonContent> = {
  'ch01-l1': {
    objectives: [
      'Describir el ciclo modelar → resolver → interpretar.',
      'Distinguir modelo matemático de sistema físico real.',
    ],
    theory: [
      {
        title: '¿Por qué modelar?',
        body: 'Un sistema dinámico evoluciona en el tiempo. El modelado aproxima el comportamiento real con ecuaciones que permiten predecir salidas ante entradas y condiciones iniciales conocidas.',
      },
      {
        title: 'Modelar el sistema',
        body: 'Se identifican variables, leyes de elementos (masa, resorte, resistor…) y leyes de interconexión (D’Alembert, Kirchhoff). El resultado suele ser ecuaciones diferenciales u algebraicas.',
      },
      {
        title: 'Resolver e interpretar',
        body: 'La solución puede ser analítica (Laplace), numérica (RK4, Simulink) o en estado estacionario. Interpretar significa relacionar parámetros con tiempo de respuesta, estabilidad y precisión del modelo.',
      },
    ],
    equations: ['Modelo → EDO / EEO → Solución x(t) → Interpretación física'],
    visual: {
      id: 'modeling-pipeline',
      title: 'Ciclo de análisis',
      caption: 'Flujo típico en ingeniería de sistemas dinámicos.',
      points: ['Sistema físico', 'Modelo matemático', 'Simulación / solución', 'Validación'],
    },
  },
  'ch01-l2': {
    objectives: [
      'Clasificar entradas, salidas, estados y parámetros.',
      'Elegir variables dependientes e independientes.',
    ],
    theory: [
      {
        title: 'Entradas y salidas',
        body: 'La entrada u(t) es la excitación aplicada (fuerza, voltaje, flujo). La salida y(t) es la variable que se desea medir o controlar (desplazamiento, corriente, temperatura).',
      },
      {
        title: 'Variables de estado',
        body: 'Son el conjunto mínimo de variables que, junto con la entrada y el tiempo, determinan el comportamiento futuro. En mecánica traslacional suelen ser posición y velocidad.',
      },
      {
        title: 'Parámetros',
        body: 'Constantes del modelo: masa m, amortiguamiento c, rigidez k, resistencia R. No dependen del tiempo en modelos invariantes.',
      },
    ],
    equations: ['ẋ = f(x, u, t)', 'y = g(x, u, t)'],
    visual: {
      id: 'variables-diagram',
      title: 'Variables en un sistema',
      caption: 'Relación entre entrada, estado y salida.',
      points: ['u(t): entrada', 'x(t): estado', 'y(t): salida', 'θ: parámetros'],
    },
  },
  'ch01-l3': {
    objectives: [
      'Reconocer sistemas lineales vs no lineales.',
      'Entender analogías entre dominios físicos.',
    ],
    theory: [
      {
        title: 'Linealidad y superposición',
        body: 'Un sistema es lineal si cumple homogeneidad y aditividad. Permite usar transformada de Laplace, función de transferencia y principio de superposición.',
      },
      {
        title: 'Tiempo continuo',
        body: 'En este curso las variables son funciones continuas del tiempo t. Los modelos discretos se obtienen al muestrear.',
      },
      {
        title: 'Sistemas análogos',
        body: 'Mecánico, eléctrico y térmico comparten estructuras matemáticas: almacenamiento (inercia/inductancia/capacitancia), disipación y acoplamiento.',
      },
    ],
    visual: {
      id: 'system-classification',
      title: 'Clasificación rápida',
      caption: 'Criterios usados a lo largo del libro.',
      points: ['Lineal / no lineal', 'Tiempo continuo', 'Invariante en el tiempo', 'Analogías entre dominios'],
    },
  },
};
