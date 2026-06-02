import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

type LabComponent = ComponentType | LazyExoticComponent<ComponentType>;

export const simulationRegistry: Record<string, LabComponent> = {
  'mass-spring-damper': lazy(() =>
    import('./labs/mass-spring-damper/MassSpringDamperLab').then((m) => ({
      default: m.MassSpringDamperLab,
    }))
  ),
  'first-order': lazy(() =>
    import('./labs/first-order/FirstOrderLab').then((m) => ({ default: m.FirstOrderLab }))
  ),
  'mechanical-electrical-analogy': lazy(() =>
    import('./labs/mechanical-electrical-analogy/AnalogyLab').then((m) => ({
      default: m.AnalogyLab,
    }))
  ),
  'bode-plot': lazy(() =>
    import('./labs/bode-plot/BodeLab').then((m) => ({ default: m.BodeLab }))
  ),
  'pole-zero': lazy(() =>
    import('./labs/pole-zero/PoleZeroLab').then((m) => ({ default: m.PoleZeroLab }))
  ),
  linearization: lazy(() =>
    import('./labs/linearization/LinearizationLab').then((m) => ({ default: m.LinearizationLab }))
  ),
  'motor-dc': lazy(() =>
    import('./labs/motor-dc/MotorDCLab').then((m) => ({ default: m.MotorDCLab }))
  ),
  thermal: lazy(() =>
    import('./labs/thermal/ThermalLab').then((m) => ({ default: m.ThermalLab }))
  ),
  fluid: lazy(() => import('./labs/fluid/FluidLab').then((m) => ({ default: m.FluidLab }))),
  'root-locus': lazy(() =>
    import('./labs/root-locus/RootLocusLab').then((m) => ({ default: m.RootLocusLab }))
  ),
  pid: lazy(() => import('./labs/pid-feedback/PidLab').then((m) => ({ default: m.PidLab }))),
  'block-diagram': lazy(() =>
    import('./labs/block-diagram/BlockDiagramLab').then((m) => ({ default: m.BlockDiagramLab }))
  ),
  'second-order': lazy(() =>
    import('./labs/second-order/SecondOrderLab').then((m) => ({ default: m.SecondOrderLab }))
  ),
  'phase-portrait': lazy(() =>
    import('./labs/phase-portrait/PhasePortraitLab').then((m) => ({ default: m.PhasePortraitLab }))
  ),
  'energy-msd': lazy(() =>
    import('./labs/energy-msd/EnergyMSDLab').then((m) => ({ default: m.EnergyMSDLab }))
  ),
  'signal-waveforms': lazy(() =>
    import('./labs/signal-waveforms/WaveformsLab').then((m) => ({ default: m.WaveformsLab }))
  ),
  'signal-convolution': lazy(() =>
    import('./labs/signal-convolution/ConvolutionLab').then((m) => ({
      default: m.ConvolutionLab,
    }))
  ),
  'fourier-series': lazy(() =>
    import('./labs/fourier-series/FourierSeriesLab').then((m) => ({ default: m.FourierSeriesLab }))
  ),
  sampling: lazy(() =>
    import('./labs/sampling/SamplingLab').then((m) => ({ default: m.SamplingLab }))
  ),
  'am-modulation': lazy(() =>
    import('./labs/am-modulation/AMModulationLab').then((m) => ({ default: m.AMModulationLab }))
  ),
  nyquist: lazy(() =>
    import('./labs/nyquist/NyquistLab').then((m) => ({ default: m.NyquistLab }))
  ),
};

export function getSimulation(id: string): LabComponent | null {
  return simulationRegistry[id] ?? null;
}
