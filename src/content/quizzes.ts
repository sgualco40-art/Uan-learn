import type { QuizQuestion } from '@/types/quiz';
import { getExtraQuizQuestions } from '@/content/quizExtras';
import { oppenheimQuizzes } from '@/content/oppenheimQuizzes';

export const lessonQuizzes: Record<string, QuizQuestion[]> = {
  'ch01-l1': [
    {
      id: 'q1',
      question: '¿Cuál es el primer paso en el análisis de un sistema dinámico?',
      options: ['Interpretar resultados', 'Modelar el sistema', 'Diseñar control PID', 'Linearizar siempre'],
      correctIndex: 1,
      explanation: 'Primero se construye el modelo; luego se resuelve e interpreta.',
    },
  ],
  'ch01-l2': [
    {
      id: 'q1',
      question: '¿Qué describe el vector de estado?',
      options: [
        'Solo la salida medida',
        'El conjunto mínimo que determina el comportamiento futuro',
        'Los parámetros físicos del material',
        'La entrada escalón',
      ],
      correctIndex: 1,
      explanation: 'El estado resume la memoria dinámica del sistema.',
    },
  ],
  'ch01-l3': [
    {
      id: 'q1',
      question: 'Un sistema lineal cumple:',
      options: ['Solo superposición', 'Homogeneidad y aditividad', 'Siempre es no lineal', 'No tiene entrada'],
      correctIndex: 1,
      explanation: 'Linealidad = homogeneidad + aditividad (superposición).',
    },
  ],
  'ch02-l1': [
    {
      id: 'q1',
      question: 'La ley del resorte es:',
      options: ['F = m·a', 'F = c·ẋ', 'F = k·x', 'F = L·di/dt'],
      correctIndex: 2,
      explanation: 'Resorte: fuerza proporcional al desplazamiento.',
    },
  ],
  'ch02-l2': [
    {
      id: 'q1',
      question: 'D’Alembert permite escribir ecuaciones como si el sistema estuviera en:',
      options: ['Equilibrio estático equivalente', 'Estado estacionario únicamente', 'Frecuencia compleja', 'Vacío'],
      correctIndex: 0,
      explanation: 'Se introduce la fuerza de inercia −m·ẍ en el DCL.',
    },
  ],
  'ch02-l3': [
    {
      id: 'q1',
      question: 'La EDO del sistema masa–resorte–amortiguador es:',
      options: ['m·ẋ + k·x = F', 'm·ẍ + c·ẋ + k·x = F', 'τ·ẏ + y = K·u', 'V = R·I solamente'],
      correctIndex: 1,
      explanation: 'Segundo orden: inercia + amortiguamiento + rigidez.',
    },
  ],
  'ch02-l4': [
    {
      id: 'q1',
      question: 'Si ζ < 1, la respuesta libre es:',
      options: ['Sobreamortiguada', 'Subamortiguada (oscilatoria)', 'Sin solución', 'Solo rampa'],
      correctIndex: 1,
      explanation: 'ζ < 1 implica polos complejos y oscilación amortiguada.',
    },
  ],
  'ch03-l1': [
    {
      id: 'q1',
      question: 'La forma de estado estándar es:',
      options: ['y = G·u', 'ẋ = A·x + B·u', 'F = k·x', 'P = V·I'],
      correctIndex: 1,
      explanation: 'Estado: ẋ = Ax + Bu, y = Cx + Du.',
    },
  ],
  'ch03-l2': [
    {
      id: 'q1',
      question: 'La función de transferencia relaciona:',
      options: ['Fuerza y masa', 'Y(s) y U(s) con CI cero', 'Solo entradas', 'Energía y potencia'],
      correctIndex: 1,
      explanation: 'G(s) = Y(s)/U(s) con condiciones iniciales nulas.',
    },
  ],
  'ch03-l3': [
    {
      id: 'q1',
      question: 'La matriz A en ẋ = Ax + Bu representa:',
      options: ['Ganancia estática', 'Dinámica interna del sistema', 'Solo la entrada', 'El sensor'],
      correctIndex: 1,
      explanation: 'A codifica cómo evolucionan los estados.',
    },
  ],
  'ch04-l1': [
    {
      id: 'q1',
      question: 'Un integrador en un diagrama de bloques corresponde a:',
      options: ['Multiplicar por K', 'Integrar la señal de entrada', 'Sumar dos señales', 'Derivar dos veces'],
      correctIndex: 1,
      explanation: 'Salida = ∫ entrada dt.',
    },
  ],
  'ch04-l2': [
    {
      id: 'q1',
      question: 'Dos bloques en serie tienen función equivalente:',
      options: ['G = G₁ + G₂', 'G = G₁·G₂', 'G = 1/G₁', 'G = G₁ − G₂'],
      correctIndex: 1,
      explanation: 'En serie las transferencias se multiplican.',
    },
  ],
  'ch04-l3': [
    {
      id: 'q1',
      question: 'El escalón unitario sirve para observar:',
      options: ['Solo ruido', 'Régimen transitorio y valor final', 'Solo polos', 'Solo derivada'],
      correctIndex: 1,
      explanation: 'El escalón excita dinámica y estado estacionario.',
    },
  ],
  'ch04-l4': [
    {
      id: 'q1',
      question: 'En τ·ẏ + y = K·u, el polo de G(s) = K/(τs+1) está en:',
      options: ['s = τ', 's = −1/τ', 's = K', 's = 0'],
      correctIndex: 1,
      explanation: 'Denominador τs+1 = 0 → s = −1/τ.',
    },
  ],
  'ch05-l1': [
    {
      id: 'q1',
      question: 'En rotación, la inercia J es análoga a:',
      options: ['La masa m', 'El resorte k', 'La resistencia R', 'El capacitor C'],
      correctIndex: 0,
      explanation: 'J en J·θ̈ ↔ m en m·ẍ.',
    },
  ],
  'ch05-l2': [
    {
      id: 'q1',
      question: 'Un engranaje relaciona principalmente:',
      options: ['Torque y velocidad entre ejes', 'Solo voltaje', 'Solo temperatura', 'Solo flujo másico'],
      correctIndex: 0,
      explanation: 'Transforma T y ω entre ejes acoplados.',
    },
  ],
  'ch05-l3': [
    {
      id: 'q1',
      question: 'La EDO rotacional tiene la misma forma que:',
      options: ['Solo primer orden', 'El sistema masa–resorte translacional', 'Solo estático', 'Ohm puro'],
      correctIndex: 1,
      explanation: 'Segundo orden: inercia + disipación + rigidez.',
    },
  ],
  'ch06-l1': [
    {
      id: 'q1',
      question: 'En un inductor ideal:',
      options: ['v = R·i', 'v = L·di/dt', 'i = C·dv/dt', 'v = 0 siempre'],
      correctIndex: 1,
      explanation: 'El inductor relaciona voltaje con derivada de corriente.',
    },
  ],
  'ch06-l2': [
    {
      id: 'q1',
      question: 'En la analogía estándar, el resorte k corresponde a:',
      options: ['R', 'L', '1/C', 'V'],
      correctIndex: 2,
      explanation: 'k·x ↔ q/C → rigidez ↔ inversa de capacitancia.',
    },
  ],
  'ch06-l3': [
    {
      id: 'q1',
      question: 'Si m, c, k son parámetros mecánicos, el C equivalente es:',
      options: ['C = k', 'C = 1/k', 'C = m', 'C = c'],
      correctIndex: 1,
      explanation: 'k ↔ 1/C, entonces C = 1/k.',
    },
  ],
  'ch06-l4': [
    {
      id: 'q1',
      question: 'Con L = m, R = c y C = 1/k, las respuestas normalizadas de x(t) y q(t):',
      options: ['Son siempre idénticas en forma', 'Nunca se parecen', 'Solo en estático', 'Solo si ζ > 1'],
      correctIndex: 0,
      explanation: 'Misma EDO → misma forma de respuesta.',
    },
  ],
  'ch07-l1': [
    {
      id: 'q1',
      question: 'La transformada de Laplace convierte derivadas en:',
      options: ['Integrales indefinidas', 'Operaciones algebraicas en s', 'Solo números reales', 'Fourier'],
      correctIndex: 1,
      explanation: 'Derivar en t ↔ multiplicar por s (con CI).',
    },
  ],
  'ch07-l2': [
    {
      id: 'q1',
      question: 'Polos en el semiplano izquierdo indican:',
      options: ['Inestabilidad', 'Estabilidad asintótica', 'Solo oscilación sin amortiguamiento', 'Ganancia infinita'],
      correctIndex: 1,
      explanation: 'Re(s) < 0 → modos decaen.',
    },
  ],
  'ch07-l3': [
    {
      id: 'q1',
      question: 'La transformada del escalón unitario es:',
      options: ['1', '1/s', 's', 'δ(s)'],
      correctIndex: 1,
      explanation: 'U(s) = 1/s.',
    },
  ],
  'ch08-l1': [
    {
      id: 'q1',
      question: 'G(s) = Y(s)/U(s) se define con:',
      options: ['Cualquier condición inicial', 'Condiciones iniciales cero', 'Solo entrada nula', 'Solo salida nula'],
      correctIndex: 1,
      explanation: 'TF estándar asume CI nulas.',
    },
  ],
  'ch08-l2': [
    {
      id: 'q1',
      question: 'En Bode, la magnitud se expresa usualmente en:',
      options: ['Watts', 'Decibeles (dB)', 'Metros', 'Radianes'],
      correctIndex: 1,
      explanation: '20·log₁₀|G(jω)| dB.',
    },
  ],
  'ch08-l3': [
    {
      id: 'q1',
      question: 'Si ζ < 1, los polos de 2.º orden son:',
      options: ['Reales positivos', 'Complejos conjugados', 'Solo en el origen', 'Inexistentes'],
      correctIndex: 1,
      explanation: 'ζ < 1 → par complejo conjugado.',
    },
  ],
  'ch08-l4': [
    {
      id: 'q1',
      question: '¿Qué tres vistas describen el mismo sistema lineal?',
      options: [
        'Solo tiempo',
        'Tiempo, frecuencia (Bode) y plano s',
        'Solo diagrama de bloques',
        'Solo termodinámica',
      ],
      correctIndex: 1,
      explanation: 'x(t), |G(jω)| y polos en s son complementarios.',
    },
  ],
  'ch09-l1': [
    {
      id: 'q1',
      question: 'La linearización alrededor de (x₀, y₀) usa principalmente:',
      options: [
        'La integral de la curva',
        'La pendiente (dy/dx) en el punto de operación',
        'Solo el valor y₀',
        'La segunda derivada siempre',
      ],
      correctIndex: 1,
      explanation: 'y ≈ y₀ + (dy/dx)|₀·(x − x₀): ganancia local = tangente.',
    },
  ],
  'ch09-l2': [
    {
      id: 'q1',
      question: 'El modelo linealizado pierde precisión cuando:',
      options: [
        'La perturbación es muy pequeña',
        'La excitación es grande respecto al punto de operación',
        'El sistema ya es lineal',
        'ζ > 1',
      ],
      correctIndex: 1,
      explanation: 'La tangente solo aproxima bien cerca de x₀.',
    },
  ],
  'ch09-l3': [
    {
      id: 'q1',
      question: 'La linearización es válida principalmente para:',
      options: ['Cualquier magnitud', 'Perturbaciones pequeñas', 'Solo sistemas lineales', 'Nunca'],
      correctIndex: 1,
      explanation: 'La tangente aproxima bien cerca del punto de operación.',
    },
  ],
  'ch10-l1': [
    {
      id: 'q1',
      question: 'En sistemas electromecánicos, el acoplamiento magnético relaciona típicamente:',
      options: [
        'Solo temperatura y presión',
        'Variables eléctricas (V, i) y mecánicas (T, ω)',
        'Solo masa y resorte sin circuito',
        'Solo Laplace y Bode',
      ],
      correctIndex: 1,
      explanation: 'Motores y transductores unen dominio eléctrico y mecánico.',
    },
  ],
  'ch10-l2': [
    {
      id: 'q1',
      question: 'El modelo simplificado del motor DC en velocidad es:',
      options: ['m·ẍ + k·x = F', 'J·ω̇ + b·ω = K·V', 'τ·ẏ + y = u', 'V = R·I solamente'],
      correctIndex: 1,
      explanation: 'Inercia J, fricción b y ganancia K del par eléctrico.',
    },
  ],
  'ch10-l3': [
    {
      id: 'q1',
      question: 'En el modelo simplificado del motor, ω en régimen aumenta con:',
      options: ['Mayor voltaje V', 'Solo menor J', 'Solo mayor b', 'Eliminar K'],
      correctIndex: 0,
      explanation: 'Más V → más torque → mayor ω; en régimen ω ≈ K·V/b.',
    },
  ],
  'ch11-l1': [
    {
      id: 'q1',
      question: 'En el modelo térmico RC, la capacitancia C representa:',
      options: [
        'Almacenamiento de energía térmica',
        'Disipación instantánea al ambiente',
        'Solo la entrada escalón',
        'La ganancia del controlador',
      ],
      correctIndex: 0,
      explanation: 'C almacena; R disipa hacia el ambiente (análogo RC).',
    },
  ],
  'ch11-l2': [
    {
      id: 'q1',
      question: 'La constante de tiempo τ del sistema térmico equivale a:',
      options: ['R·C', 'R/C', 'C/R', 'R + C'],
      correctIndex: 0,
      explanation: 'Misma forma que un circuito RC de primer orden.',
    },
  ],
  'ch12-l1': [
    {
      id: 'q1',
      question: 'La ecuación del nivel en un tanque es del tipo:',
      options: [
        'A·dh/dt = q_in − h/R',
        'm·ẍ + c·ẋ + k·x = 0',
        'V = L·di/dt solamente',
        'F = Kp·e',
      ],
      correctIndex: 0,
      explanation: 'Capacitancia A y resistencia hidráulica R → 1.er orden en h.',
    },
  ],
  'ch12-l2': [
    {
      id: 'q1',
      question: 'El nivel final del tanque h∞ con q_in constante es:',
      options: ['R·q_in', 'q_in/R', 'A·q_in', '0'],
      correctIndex: 0,
      explanation: 'En equilibrio q_in = h/R → h = R·q_in.',
    },
  ],
  'ch13-l1': [
    {
      id: 'q1',
      question: 'Con realimentación negativa típica, la función de lazo cerrado es:',
      options: ['G + H', 'G·H', 'G/(1 + G·H)', '1/G'],
      correctIndex: 2,
      explanation: 'T_F = G/(1 + G·H) para H en la rama de realimentación.',
    },
  ],
  'ch13-l2': [
    {
      id: 'q1',
      question: 'En un sistema de 2.º orden, ζ y ωₙ determinan principalmente:',
      options: [
        'Solo el voltaje de alimentación',
        'Sobrepaso y rapidez de la respuesta',
        'Solo la temperatura ambiente',
        'El caudal de entrada del tanque',
      ],
      correctIndex: 1,
      explanation: 'ζ controla amortiguamiento/sobrepaso; ωₙ la velocidad.',
    },
  ],
  'ch14-l1': [
    {
      id: 'q1',
      question: 'El lugar de raíces muestra:',
      options: [
        'Solo la respuesta en el tiempo',
        'Trayectorias de polos en el plano s al variar K',
        'Solo el diagrama de Bode',
        'La ley de Ohm',
      ],
      correctIndex: 1,
      explanation: 'Al cambiar la ganancia, los polos se mueven en el plano s.',
    },
  ],
  'ch14-l2': [
    {
      id: 'q1',
      question: 'Al aumentar K en el lugar de raíces, los polos generalmente:',
      options: ['Se mueven en el plano s', 'Desaparecen', 'Solo suben ωₙ sin cambiar σ', 'No cambian'],
      correctIndex: 0,
      explanation: 'K modifica la ecuación característica.',
    },
  ],
  'ch15-l1': [
    {
      id: 'q1',
      question: 'En control proporcional P, la ley de control es:',
      options: ['u = Kp·e con e = r − y', 'u = Kp·∫e dt', 'u = 0', 'y = r sin integrar'],
      correctIndex: 0,
      explanation: 'Acción proporcional al error entre referencia y salida.',
    },
  ],
  'ch15-l2': [
    {
      id: 'q1',
      question: 'En el lab de control P sobre un MSD, aumentar Kp suele:',
      options: [
        'Endurecer la respuesta y afectar el amortiguamiento efectivo',
        'Eliminar el error sin cambiar dinámica',
        'Apagar la planta',
        'Convertir el sistema en térmico',
      ],
      correctIndex: 0,
      explanation: 'Kp modifica la ecuación cerrada y el ζ efectivo del 2.º orden.',
    },
  ],
};

export function getLessonQuizzes(lessonId: string): QuizQuestion[] {
  const oppenheim = oppenheimQuizzes[lessonId];
  if (oppenheim?.length) return oppenheim;

  const base = lessonQuizzes[lessonId] ?? [];
  if (base.length === 0) return [];
  return [...base, ...getExtraQuizQuestions(lessonId)];
}
