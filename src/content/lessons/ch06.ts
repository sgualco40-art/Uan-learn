import type { LessonContent } from '@/types/lessonContent';

export const ch06Lessons: Record<string, LessonContent> = {
  'ch06-l1': {
    objectives: ['Identificar voltaje, corriente y elementos R, L, C.'],
    theory: [
      {
        title: 'Leyes de elementos',
        body: 'Resistor v = R·i, inductor v = L·di/dt, capacitor i = C·dv/dt. Fuentes de voltaje o corriente excitan el circuito.',
      },
      {
        title: 'Kirchhoff',
        body: 'KVL y KCL permiten obtener ecuaciones del circuito, análogas a DCL y restricciones geométricas.',
      },
    ],
    equations: ['v = R·i', 'v = L·di/dt', 'i = C·dv/dt'],
    visual: {
      id: 'block-diagram',
      title: 'Circuito RLC serie',
      caption: 'Tres elementos en serie con fuente de voltaje.',
      points: ['R — disipación', 'L — inercia', 'C — almacenamiento'],
    },
  },
  'ch06-l2': {
    objectives: ['Obtener ecuación de un circuito serie RLC.'],
    theory: [
      {
        title: 'Ecuación para la carga q',
        body: 'Con q = ∫i dt, el circuito serie L-R-C cumple L·q̈ + R·q̇ + (1/C)·q = v(t), idéntica en forma a m·ẍ + c·ẋ + k·x = F.',
      },
    ],
    equations: ['L·q̈ + R·q̇ + q/C = V(t)'],
    visual: {
      id: 'variables-diagram',
      title: 'Analogía fuerza–voltaje',
      caption: 'Tabla de correspondencias del libro.',
      points: ['F ↔ V', 'v ↔ i', 'm ↔ L', 'c ↔ R', 'k ↔ 1/C'],
    },
  },
  'ch06-l3': {
    objectives: ['Simular mecánico y eléctrico equivalente.', 'Verificar misma forma de respuesta.'],
    theory: [
      {
        title: 'Laboratorio de analogías',
        body: 'Al elegir L = m, R = c y C = 1/k, las respuestas de desplazamiento y carga coinciden en forma para la misma excitación escalón.',
      },
    ],
    equations: ['m·ẍ + c·ẋ + k·x = F', 'L·q̈ + R·q̇ + q/C = V'],
    visual: {
      id: 'first-order-response',
      title: 'Dos dominios, una ecuación',
      caption: 'Abre el lab para comparar curvas normalizadas.',
      points: ['Ajusta m, c, k', 'Lee L, R, C equivalentes', 'Compara x(t) y q(t)'],
    },
  },
  'ch06-l4': {
    objectives: ['Ejecutar el laboratorio de analogías.', 'Interpretar equivalencia de parámetros.'],
    theory: [
      {
        title: 'Uso del lab',
        body: 'Modifica parámetros mecánicos y observa cómo cambian los eléctricos equivalentes y ambas respuestas.',
      },
    ],
    visual: {
      id: 'variables-diagram',
      title: 'Lab analogías',
      caption: 'Pestaña Lab en esta lección.',
      points: ['Escalón en F y V', 'Respuestas normalizadas'],
    },
  },
};
