import type { LessonContent } from '@/types/lessonContent';

export const sigCh02Lessons: Record<string, LessonContent> = {
  'sig-ch02-l1': {
    objectives: [
      'Escribir la suma de convolución y(n) = Σ x[k]h[n−k].',
      'Interpretar h[n] como respuesta al impulso unitario.',
    ],
    theory: [
      {
        title: 'Representación con impulsos',
        body: 'Cualquier señal DT puede expresarse como suma ponderada de δ[n−k]. Un sistema LTI responde a cada impulso escalado y desplazado según h[n].',
      },
      {
        title: 'Suma de convolución',
        body: 'y[n] = Σ_{k=−∞}^{∞} x[k] h[n−k]. Es la salida cuando la entrada es x[n] y el sistema es causal si h[n]=0 para n<0.',
      },
    ],
    equations: ['y[n] = x[n] * h[n] = Σ x[k] h[n−k]'],
    visual: {
      id: 'conv-dt',
      title: 'Convolución discreta',
      caption: 'Volteo y deslizamiento de h[n] respecto a x[n].',
      points: ['Impulso δ[n]', 'Respuesta h[n]', 'Suma acumulada'],
    },
  },
  'sig-ch02-l2': {
    objectives: [
      'Aplicar la integral de convolución en tiempo continuo.',
      'Usar propiedades: conmutatividad, asociatividad, distributividad.',
    ],
    theory: [
      {
        title: 'Convolución continua',
        body: 'y(t) = ∫ x(τ) h(t−τ) dτ. Para sistemas causales con entrada causal, los límites se acotan según soporte de x y h.',
      },
      {
        title: 'Propiedades LTI',
        body: 'La convolución conmuta si el sistema es LTI. La respuesta a exponenciales complejas es escalamiento por H(jω) en régimen permanente.',
      },
    ],
    equations: ['y(t) = x(t) * h(t) = ∫ x(τ) h(t−τ) dτ'],
    visual: {
      id: 'conv-ct',
      title: 'Convolución continua',
      caption: 'Área bajo el producto x(τ)h(t−τ).',
      points: ['Entrada x(t)', 'Impulso h(t)', 'Salida y(t)'],
    },
  },
  'sig-ch02-l3': {
    objectives: [
      'Relacionar EDO lineales con función de transferencia H(s).',
      'Escribir EED y respuesta mediante polinomios en z⁻¹.',
    ],
    theory: [
      {
        title: 'EDO de coeficientes constantes',
        body: 'Σ a_k y^(k)(t) = Σ b_k x^(k)(t). Con condiciones iniciales en reposo, Y(s) = H(s)X(s) con H(s) racional.',
      },
      {
        title: 'Ecuaciones en diferencias',
        body: 'Σ a_k y[n−k] = Σ b_k x[n−k]. Sistemas IIR vs FIR según retroalimentación. Diagramas de bloques implementan sumadores y retardos.',
      },
    ],
    equations: ['Σ a_k y^(k) = Σ b_k x^(k)', 'Σ a_k y[n−k] = Σ b_k x[n−k]'],
    visual: {
      id: 'edo-eed',
      title: 'Modelos LTI',
      caption: 'Dominio t/n ↔ dominio s/z.',
      points: ['EDO CT', 'EED DT', 'Diagrama de bloques'],
    },
  },
};
