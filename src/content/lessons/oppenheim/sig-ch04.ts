import type { LessonContent } from '@/types/lessonContent';

export const sigCh04Lessons: Record<string, LessonContent> = {
  'sig-ch04-l1': {
    objectives: [
      'Definir X(jω) como límite de periodo infinito.',
      'Usar pares: δ, rect, exp, sin.',
    ],
    theory: [
      {
        title: 'Transformada de Fourier CT',
        body: 'X(jω) = ∫ x(t) e^{-jωt} dt. Existe si la señal es absolutamente integrable o se usa distribuciones.',
      },
      {
        title: 'Pares básicos',
        body: 'Rect ↔ sinc, δ(t) ↔ 1, e^{jω₀t} ↔ 2πδ(ω−ω₀). La simetría de x(t) afecta fase de X(jω).',
      },
    ],
    equations: ['X(jω) = ∫ x(t) e^{-jωt} dt', 'x(t) = (1/2π) ∫ X(jω) e^{jωt} dω'],
    visual: {
      id: 'ft-pairs',
      title: 'Dominio ω',
      caption: 'Puente entre t y frecuencia angular.',
      points: ['Rect/sinc', 'Impulso', 'Sinusoide'],
    },
  },
  'sig-ch04-l2': {
    objectives: [
      'Aplicar Y(jω) = H(jω)X(jω) en LTI.',
      'Interpretar filtrado como multiplicación espectral.',
    ],
    theory: [
      {
        title: 'Propiedad de convolución',
        body: 'x*h ↔ X(jω)H(jω). El análisis en frecuencia convierte convolución en producto.',
      },
      {
        title: 'Sistemas diferenciales',
        body: 'H(jω) = N(jω)/D(jω) para sistemas LTI descritos por EDO lineales con coeficientes constantes.',
      },
    ],
    equations: ['y(t) = x(t)*h(t) ↔ Y(jω) = H(jω)X(jω)'],
    visual: {
      id: 'conv-freq',
      title: 'Convolución ↔ producto',
      caption: 'Filtro en dominio de la frecuencia.',
      points: ['H(jω)', '|H| y ∠H', 'Respuesta senoidal'],
    },
  },
  'sig-ch04-l3': {
    objectives: [
      'Usar teorema de modulación: x(t)cos ω₀t.',
      'Entender desplazamiento espectral por multiplicación.',
    ],
    theory: [
      {
        title: 'Multiplicación en tiempo',
        body: 'x(t)y(t) ↔ (1/2π) X(jω) * Y(jω). Con y(t)=cos ω₀t se desplaza el espectro alrededor de ±ω₀.',
      },
      {
        title: 'Modulación AM',
        body: 'Base para comunicaciones: mensaje banda base trasladado a banda de paso.',
      },
    ],
    equations: ['x(t)cos ω₀t ↔ (1/2)[X(j(ω−ω₀)) + X(j(ω+ω₀))]'],
    visual: {
      id: 'modulation',
      title: 'Modulación',
      caption: 'Espectro desdoblado en ±ω₀.',
      points: ['Mensaje', 'Portadora', 'AM'],
    },
  },
};
