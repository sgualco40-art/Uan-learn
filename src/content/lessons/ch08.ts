import type { LessonContent } from '@/types/lessonContent';

export const ch08Lessons: Record<string, LessonContent> = {
  'ch08-l1': {
    objectives: ['Definir función de transferencia G(s) = Y(s)/U(s).'],
    theory: [
      {
        title: 'Función de transferencia',
        body: 'Relación entre Laplace de salida y entrada con condiciones iniciales nulas. Codifica dinámica del sistema.',
      },
    ],
    equations: ['G(s) = Y(s)/U(s)', 'G(s) = K·ωₙ² / (s² + 2ζωₙs + ωₙ²)'],
    visual: {
      id: 'block-diagram',
      title: 'Bloque G(s)',
      caption: 'Representación compacta en diagramas.',
      points: ['Entrada U(s)', 'Salida Y(s)', 'Polos de G'],
    },
  },
  'ch08-l2': {
    objectives: ['Leer diagrama de Bode (magnitud y fase).'],
    theory: [
      {
        title: 'Respuesta en frecuencia',
        body: 'Sustituir s = jω en G(s) obtiene |G(jω)| y ∠G(jω). El diagrama de Bode muestra ambas vs ω en escala log.',
      },
    ],
    visual: {
      id: 'first-order-response',
      title: 'Bode de 2.º orden',
      caption: 'Lab: magnitud en dB y fase en grados.',
      points: ['Pico de resonancia si ζ bajo', '−180° a alta frecuencia'],
    },
  },
  'ch08-l3': {
    objectives: ['Ubicar polos en el plano s.', 'Relacionar ζ y ωₙ con posición de polos.'],
    theory: [
      {
        title: 'Plano s',
        body: 'Polos en semiplano izquierdo → estabilidad. Parte imaginaria → frecuencia de oscilación. Distancia al origen → rapidez.',
      },
    ],
    equations: ['s = −ζωₙ ± jωₙ√(1−ζ²)'],
    visual: {
      id: 'state-space',
      title: 'Lab plano s',
      caption: 'Visualiza polos al cambiar ζ y ωₙ.',
      points: ['Cruces × = polos', 'ζ controla amortiguamiento'],
    },
  },
  'ch08-l4': {
    objectives: ['Usar labs de Bode y plano s juntos.'],
    theory: [
      {
        title: 'Análisis completo',
        body: 'El dominio temporal (labs MSD), frecuencial (Bode) y complejo (polos) describen el mismo sistema desde tres vistas.',
      },
    ],
    visual: {
      id: 'block-diagram',
      title: 'Tres vistas',
      caption: 'x(t), |G(jω)|, polos en s.',
      points: ['Tiempo', 'Frecuencia', 'Plano s'],
    },
  },
};
