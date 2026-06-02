import type { LessonContent } from '@/types/lessonContent';

export const ch04Lessons: Record<string, LessonContent> = {
  'ch04-l1': {
    objectives: [
      'Reconocer bloques sumador, ganancia e integrador.',
      'Relacionar bloques con ecuaciones diferenciales.',
    ],
    theory: [
      {
        title: 'Sumador',
        body: 'Combina señales con signo (+/−). Representa superposición de efectos en un nodo.',
      },
      {
        title: 'Ganancia',
        body: 'Multiplica la señal por una constante (masa inversa, amplificación, etc.).',
      },
      {
        title: 'Integrador',
        body: 'Salida es la integral de la entrada. Un integrador convierte aceleración en velocidad, o velocidad en posición.',
      },
    ],
    visual: {
      id: 'block-diagram',
      title: 'Bloques elementales',
      caption: 'Vocabulario de diagramas de bloques (Cap. 4).',
      points: ['Σ sumador', 'K ganancia', '∫ integrador'],
    },
  },
  'ch04-l2': {
    objectives: [
      'Construir diagramas desde ecuaciones de estado o E/S.',
      'Reducir bloques en serie y paralelo.',
    ],
    theory: [
      {
        title: 'De ecuación a diagrama',
        body: 'Despejar la derivada de mayor orden y encadenar integradores con realimentación de términos de estado.',
      },
      {
        title: 'Álgebra de bloques',
        body: 'Serie: G = G₁·G₂. Paralelo: G = G₁ ± G₂. Realimentación: G = G₁/(1 ± G₁G₂).',
      },
    ],
    visual: {
      id: 'block-diagram',
      title: 'Estructura típica',
      caption: 'Realimentación de estados en sistema de 2.º orden.',
      points: ['Cadena de integradores', 'Realimentación k, c', 'Entrada F(s)'],
    },
  },
  'ch04-l3': {
    objectives: [
      'Asociar simulación con entradas escalón y rampa.',
      'Leer respuesta en un scope temporal.',
    ],
    theory: [
      {
        title: 'Entradas de prueba',
        body: 'Escalón, rampa e impulso caracterizan el comportamiento. El escalón revela régimen transitorio y valor final.',
      },
      {
        title: 'Herramientas',
        body: 'El libro usa MATLAB/Simulink; DynaLearn ofrece labs en navegador con el mismo espíritu pedagógico.',
      },
    ],
    visual: {
      id: 'block-diagram',
      title: 'Simulación',
      caption: 'Entrada → modelo → scope.',
      points: ['Generador de señal', 'Modelo en bloques', 'y(t) en scope'],
    },
  },
  'ch04-l4': {
    objectives: [
      'Analizar τ·ẏ + y = K·u para entrada escalón.',
      'Relacionar τ con constante de tiempo y polo en s = −1/τ.',
    ],
    theory: [
      {
        title: 'Primer orden',
        body: 'Muchos subsistemas (circuitos RC, velocidad con fricción dominante) se aproximan con una sola constante de tiempo τ.',
      },
      {
        title: 'Respuesta al escalón',
        body: 'Con u escalón unitario: y(t) = K(1 − e^(−t/τ)) para condiciones iniciales cero. El 63% del valor final ocurre en t = τ.',
      },
      {
        title: 'Función de transferencia',
        body: 'G(s) = K/(τs + 1). Polo real en s = −1/τ.',
      },
    ],
    equations: ['τ·ẏ + y = K·u', 'G(s) = K/(τs + 1)', 'y_escalón = K(1 − e^(−t/τ))'],
    visual: {
      id: 'first-order-response',
      title: 'Sistema de 1.er orden',
      caption: 'Laboratorio: ajusta τ y K y observa el escalón.',
      points: ['τ: rapidez', 'K: ganancia DC', 'Polo en −1/τ'],
    },
  },
};
