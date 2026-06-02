import type { QuizQuestion } from '@/types/quiz';

/** Banco de preguntas extra por capítulo (2 por lección, rotadas). */
const chapterPools: Record<string, Omit<QuizQuestion, 'id'>[]> = {
  ch01: [
    {
      question: 'Un parámetro del modelo se distingue de una variable porque:',
      options: [
        'Cambia con el tiempo en cada simulación',
        'Describe propiedades fijas del sistema',
        'Siempre es la salida',
        'Es igual a la entrada',
      ],
      correctIndex: 1,
      explanation: 'Los parámetros (m, k, R…) son constantes del modelo.',
    },
    {
      question: 'La salida de un sistema dinámico es:',
      options: [
        'La variable que se observa o controla',
        'Siempre la fuerza aplicada',
        'Solo el estado interno',
        'Un parámetro de material',
      ],
      correctIndex: 0,
      explanation: 'La salida y es lo que medimos o nos interesa.',
    },
    {
      question: 'Un sistema en tiempo continuo se describe con:',
      options: ['EDO en t', 'Solo tablas estáticas', 'Solo lógica booleana', 'Solo secuencias discretas'],
      correctIndex: 0,
      explanation: 't continuo → derivadas en las ecuaciones.',
    },
    {
      question: 'La analogía entre dominios físicos permite:',
      options: [
        'Reutilizar métodos de análisis',
        'Eliminar las ecuaciones',
        'Evitar simulación',
        'Solo medir temperatura',
      ],
      correctIndex: 0,
      explanation: 'Misma estructura matemática en mecánica, eléctrico, etc.',
    },
  ],
  ch02: [
    {
      question: 'El amortiguador viscoso produce una fuerza:',
      options: ['Proporcional a x', 'Proporcional a ẋ', 'Constante', 'Proporcional a ẍ solamente'],
      correctIndex: 1,
      explanation: 'F = c·ẋ (disipación por velocidad).',
    },
    {
      question: 'En el DCL, la suma de fuerzas en un cuerpo equivale a:',
      options: ['m·ẍ', 'k·x', 'c·ẋ', '0 siempre'],
      correctIndex: 0,
      explanation: 'Segunda ley de Newton: ΣF = m·a.',
    },
    {
      question: 'La energía potencial del resorte es:',
      options: ['½·m·v²', '½·k·x²', 'c·ẋ²', 'R·i²'],
      correctIndex: 1,
      explanation: 'E_p = ½kx² para deformación x.',
    },
    {
      question: 'ζ = 1 corresponde a respuesta:',
      options: ['Subamortiguada', 'Críticamente amortiguada', 'Inestable', 'Periódica sin decaimiento'],
      correctIndex: 1,
      explanation: 'Amortiguamiento crítico: sin oscilación visible.',
    },
    {
      question: 'Un sistema sobreamortiguado (ζ > 1) tiene polos:',
      options: ['Complejos', 'Reales y distintos', 'Solo en jω', 'En el origen doble'],
      correctIndex: 1,
      explanation: 'Dos modos reales exponenciales distintos.',
    },
  ],
  ch03: [
    {
      question: 'La salida en forma de estado se escribe:',
      options: ['ẋ = Ax', 'y = Cx + Du', 'F = ma', 'V = Ri'],
      correctIndex: 1,
      explanation: 'y combina estados (y entradas si hay D).',
    },
    {
      question: 'El orden del sistema es igual a:',
      options: ['Número de entradas', 'Dimensión del vector de estado', 'Solo el número de salidas', 'Siempre 1'],
      correctIndex: 1,
      explanation: 'Orden = número de variables de estado.',
    },
    {
      question: 'G(s) se obtiene típicamente con:',
      options: ['CI nulas y Laplace', 'Solo mediciones sin modelo', 'Solo integración numérica', 'Solo Bode'],
      correctIndex: 0,
      explanation: 'Laplace de la EDO con condiciones iniciales cero.',
    },
    {
      question: 'Un polo en s = −σ (σ > 0) implica un modo que:',
      options: ['Crece', 'Decae exponencialmente', 'Oscila sin límite', 'Es constante no nula'],
      correctIndex: 1,
      explanation: 'e^{−σt} → 0 cuando t → ∞.',
    },
  ],
  ch04: [
    {
      question: 'Un bloque de ganancia K tiene salida:',
      options: ['K·entrada', '∫entrada', 'entrada/K', 'entrada + K'],
      correctIndex: 0,
      explanation: 'Amplifica la señal por K.',
    },
    {
      question: 'En paralelo de dos ramas G₁ y G₂ hacia la misma suma:',
      options: ['G = G₁·G₂', 'G = G₁ + G₂', 'G = 1/(G₁+G₂)', 'G = G₁ − G₂'],
      correctIndex: 1,
      explanation: 'Las contribuciones se suman en el nodo.',
    },
    {
      question: 'Realimentación negativa suele:',
      options: ['Estabilizar y reducir error', 'Siempre inestabilizar', 'Eliminar la planta', 'Duplicar polos en +∞'],
      correctIndex: 0,
      explanation: 'El error corrige la acción de control.',
    },
    {
      question: 'τ·ẏ + y = K·u es un sistema de:',
      options: ['Primer orden', 'Segundo orden', 'Orden cero', 'Orden infinito'],
      correctIndex: 0,
      explanation: 'Una sola variable dinámica (y).',
    },
  ],
  ch05: [
    {
      question: 'El torque T en rotación es análogo a:',
      options: ['Fuerza F', 'Voltaje V', 'Caudal q', 'Temperatura T'],
      correctIndex: 0,
      explanation: 'T es el esfuerzo rotacional ↔ F traslacional.',
    },
    {
      question: 'La velocidad angular ω es análoga a:',
      options: ['Desplazamiento x', 'Velocidad ẋ', 'Aceleración ẍ', 'Carga q'],
      correctIndex: 1,
      explanation: 'ω ↔ ẋ (variable de flujo/velocidad).',
    },
    {
      question: 'Un resorte torsional k_θ cumple:',
      options: ['T = k_θ·θ', 'T = J·θ̈', 'T = b·θ̇', 'T = 0'],
      correctIndex: 0,
      explanation: 'Torque proporcional al ángulo.',
    },
  ],
  ch06: [
    {
      question: 'En un capacitor ideal, la corriente es:',
      options: ['i = C·dv/dt', 'v = R·i', 'i = v/L', 'i = 0'],
      correctIndex: 0,
      explanation: 'C acumula carga: i = dq/dt = C·dv/dt.',
    },
    {
      question: 'La energía almacenada en un inductor es:',
      options: ['½·L·i²', '½·C·v²', 'R·i²', 'L·i'],
      correctIndex: 0,
      explanation: 'E = ½Li².',
    },
    {
      question: 'En la analogía, la masa m corresponde a:',
      options: ['R', 'L', 'C', '1/C'],
      correctIndex: 1,
      explanation: 'Inercia mecánica ↔ inductancia.',
    },
    {
      question: 'KVL en un lazo serie establece:',
      options: [
        'Suma de caídas = 0',
        'Suma de corrientes en nodo = 0',
        'F = ma',
        'q = C·v siempre',
      ],
      correctIndex: 0,
      explanation: 'Conservación de voltajes en el lazo.',
    },
  ],
  ch07: [
    {
      question: 'La transformada de Laplace de f(t) = e^{at} es:',
      options: ['1/(s−a)', '1/s', 's/(s+a)', 'a/s'],
      correctIndex: 0,
      explanation: 'L{e^{at}} = 1/(s−a) para Re(s) > a.',
    },
    {
      question: 'El teorema del valor final (con polos estables) da:',
      options: ['y(∞) = lim s→0 s·Y(s)', 'y(0) = ∞', 'Solo para senos', 'y(∞) = 0 siempre'],
      correctIndex: 0,
      explanation: 'Útil para valor estacionario ante escalón.',
    },
    {
      question: 'Un cero de G(s) es un valor de s donde:',
      options: ['G(s) = 0', 'G(s) = ∞', 'Entrada = 0', 'Salida = ∞'],
      correctIndex: 0,
      explanation: 'Numerador = 0 anula la ganancia.',
    },
  ],
  ch08: [
    {
      question: 'La frecuencia natural ωₙ de 2.º orden aparece en:',
      options: ['s² + 2ζωₙs + ωₙ²', 'τs + 1', 's + 1', 's³ + 1'],
      correctIndex: 0,
      explanation: 'Forma estándar del denominador.',
    },
    {
      question: 'A bajas frecuencias, |G(jω)| del integrador tiende a:',
      options: ['∞', '0', '1', 'ωₙ'],
      correctIndex: 0,
      explanation: 'G(s)=1/s → magnitud grande cuando ω→0.',
    },
    {
      question: 'El diagrama de Bode de fase indica:',
      options: ['Retraso/adelanto de sinusoides', 'Solo energía', 'Solo masa', 'Solo temperatura'],
      correctIndex: 0,
      explanation: '∠G(jω) es el desfase de la salida senoidal.',
    },
    {
      question: 'Polos en el semiplano derecho implican:',
      options: ['Inestabilidad', 'Estabilidad', 'Solo 1.er orden', 'Solo térmico'],
      correctIndex: 0,
      explanation: 'Modos que crecen con el tiempo.',
    },
  ],
  ch09: [
    {
      question: 'El punto de operación (x₀, y₀) es:',
      options: [
        'Donde se lineariza el elemento',
        'Siempre el origen físico',
        'Solo el máximo de la curva',
        'La entrada escalón',
      ],
      correctIndex: 0,
      explanation: 'Se evalúa la tangente en ese punto.',
    },
    {
      question: 'Para y = a·x², la ganancia local en x₀ es:',
      options: ['2a·x₀', 'a·x₀²', 'a', 'x₀'],
      correctIndex: 0,
      explanation: 'dy/dx = 2ax → pendiente 2ax₀.',
    },
  ],
  ch10: [
    {
      question: 'La constante K del motor relaciona:',
      options: ['Voltaje y torque/velocidad', 'Solo masa y resorte', 'Solo temperatura', 'Solo caudal'],
      correctIndex: 0,
      explanation: 'Parámetro de acoplamiento electromecánico.',
    },
    {
      question: 'En régimen, con J·ω̇ + b·ω = K·V y V constante, ω̇ = 0 implica:',
      options: ['ω = K·V/b', 'ω = 0', 'ω = J·V', 'ω = b/K'],
      correctIndex: 0,
      explanation: 'Equilibrio entre par motor y fricción.',
    },
  ],
  ch11: [
    {
      question: 'La resistencia térmica R tiene unidades de:',
      options: ['K/W', 'J/K', 'W/K', 'kg/s'],
      correctIndex: 0,
      explanation: 'ΔT = R·q (flujo de calor).',
    },
    {
      question: 'T(t) hacia T∞ con escalón en ambiente es respuesta de:',
      options: ['Primer orden', 'Segundo orden', 'Orden cero', 'Orden tres'],
      correctIndex: 0,
      explanation: 'Una constante de tiempo τ = RC.',
    },
  ],
  ch12: [
    {
      question: 'La capacitancia hidráulica del tanque es:',
      options: ['Área A del tanque', 'Solo R', 'Solo q_in', 'Kp'],
      correctIndex: 0,
      explanation: 'A relaciona cambio de volumen con nivel.',
    },
    {
      question: 'Si aumenta R (orificio más estrecho), h∞ con mismo q_in:',
      options: ['Aumenta', 'Disminuye', 'No cambia', 'Se vuelve cero siempre'],
      correctIndex: 0,
      explanation: 'h∞ = R·q_in → más R, más nivel.',
    },
  ],
  ch13: [
    {
      question: 'El error en lazo cerrado e = r − y mide:',
      options: ['Diferencia referencia–salida', 'Solo la entrada', 'Solo polos', 'Solo Bode'],
      correctIndex: 0,
      explanation: 'El controlador actúa sobre e.',
    },
    {
      question: 'Mayor ζ en 2.º orden generalmente reduce:',
      options: ['Sobrepaso', 'ωₙ', 'Estabilidad', 'Número de polos'],
      correctIndex: 0,
      explanation: 'Más amortiguamiento → menos overshoot.',
    },
  ],
  ch14: [
    {
      question: 'Lugar de raíces estudia polos cuando varía:',
      options: ['Ganancia K', 'Solo temperatura', 'Solo masa', 'Solo el tiempo t'],
      correctIndex: 0,
      explanation: 'K aparece en la ecuación característica.',
    },
    {
      question: 'Cruzar el eje jω en el lugar de raíces sugiere:',
      options: ['Límite de estabilidad', 'Sistema de 1.er orden', 'Solo ganancia cero', 'Solo integrador'],
      correctIndex: 0,
      explanation: 'Polos en eje imaginario → oscilación sostenida.',
    },
  ],
  ch15: [
    {
      question: 'Control P no elimina error estacionario en plantas:',
      options: ['De tipo cero (integrador en planta)', 'De 1.er orden', 'Con realimentación', 'Con referencia r'],
      correctIndex: 0,
      explanation: 'Se necesita acción integral (I) en muchos casos.',
    },
    {
      question: 'Aumentar Kp en lazo de posición 2.º orden puede:',
      options: ['Reducir error pero cambiar ζ', 'Eliminar todos los polos', 'Apagar la referencia', 'Hacer el sistema térmico'],
      correctIndex: 0,
      explanation: 'Más ganancia → respuesta más rígida, posible sobrepaso.',
    },
  ],
};

const defaultPool: Omit<QuizQuestion, 'id'>[] = [
  {
    question: 'Un modelo dinámico describe:',
    options: [
      'Cómo evolucionan las variables en el tiempo',
      'Solo valores en equilibrio estático',
      'Solo colores del diagrama',
      'Solo el precio del sensor',
    ],
    correctIndex: 0,
    explanation: 'Dinámica = dependencia temporal.',
  },
  {
    question: 'Simular el modelo sirve para:',
    options: [
      'Predecir respuestas antes de experimentar',
      'Evitar ecuaciones',
      'Eliminar entradas',
      'Solo dibujar bloques',
    ],
    correctIndex: 0,
    explanation: 'La simulación valida el análisis.',
  },
];

export function getExtraQuizQuestions(lessonId: string): QuizQuestion[] {
  const ch = lessonId.match(/^(ch\d+)/)?.[1] ?? '';
  const lessonNum = parseInt(lessonId.split('-l')[1] ?? '1', 10);
  const pool = chapterPools[ch] ?? defaultPool;
  const i1 = ((lessonNum - 1) * 2) % pool.length;
  const i2 = (i1 + 1) % pool.length;
  return [
    { ...pool[i1], id: `${lessonId}-q2` },
    { ...pool[i2], id: `${lessonId}-q3` },
  ];
}
