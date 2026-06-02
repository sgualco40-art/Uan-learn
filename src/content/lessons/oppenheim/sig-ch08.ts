import type { LessonContent } from '@/types/lessonContent';

export const sigCh08Lessons: Record<string, LessonContent> = {
  'sig-ch08-l1': {
    objectives: [
      'Escribir señal AM: x(t) = (A + m(t))cos ω_c t.',
      'Distinguir demodulación sincrónica y asincrónica.',
    ],
    theory: [
      {
        title: 'AM con portadora sinusoidal',
        body: 'El mensaje m(t) modula la amplitud de cos ω_c t. Espectro centrado en ±ω_c con banda lateral única o doble según m(t).',
      },
      {
        title: 'Demodulación',
        body: 'Sincrónica: multiplicar por cos ω_c t y filtrar paso bajo. Asincrónica: detector de envolvente (diode + LPF).',
      },
    ],
    equations: ['s(t) = A_c(1 + μ·m(t))cos ω_c t'],
    visual: {
      id: 'am',
      title: 'AM',
      caption: 'Envolvente y portadora.',
      points: ['Mensaje', 'Portadora', 'Demod'],
    },
  },
  'sig-ch08-l2': {
    objectives: [
      'Introducir FM y desviación de frecuencia.',
      'Explicar FDM y TDM como multiplexación.',
    ],
    theory: [
      {
        title: 'FM',
        body: 'Frecuencia instantánea varía con el mensaje. Ancho de banda mayor que AM (regla de Carson).',
      },
      {
        title: 'Multiplexación',
        body: 'FDM: varios canales AM en bandas distintas. TDM: canales intercalados en tiempo (PAM).',
      },
    ],
    equations: ['s_FM(t) = A_c cos(ω_c t + k_f ∫ m(τ)dτ)'],
    visual: {
      id: 'fm-fdm',
      title: 'FM y multiplexación',
      caption: 'Varios usuarios en un medio.',
      points: ['FM', 'FDM', 'TDM'],
    },
  },
  'sig-ch08-l3': {
    objectives: [
      'Definir PAM y muestreo de pulsos.',
      'Esquematizar PCM: muestreo, cuantización, codificación.',
    ],
    theory: [
      {
        title: 'PAM',
        body: 'Tren de pulsos modulados en amplitud; base de sistemas digitales sobre canal banda limitada.',
      },
      {
        title: 'PCM',
        body: 'Digitalización: muestreo → cuantización → codificación binaria. Ruido de cuantización vs bits por muestra.',
      },
    ],
    equations: ['PCM: m(t) → x[n] → bits'],
    visual: {
      id: 'pam-pcm',
      title: 'PAM / PCM',
      caption: 'De analógico a digital.',
      points: ['PAM', 'Cuantización', 'Bits'],
    },
  },
};
