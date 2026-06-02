import { Suspense } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageTransition } from '@/components/motion/PageTransition';
import { getSimulation } from '@/simulations/registry';

function LabFallback() {
  return <p className="text-zinc-400">Cargando laboratorio…</p>;
}

export function SimLabPage() {
  const { simId } = useParams<{ simId: string }>();
  const Lab = simId ? getSimulation(simId) : null;

  if (!Lab) {
    return (
      <PageTransition>
        <p className="text-zinc-400">Laboratorio no encontrado.</p>
        <Link to="/dashboard" className="mt-4 inline-block text-accent-cyan">
          Volver al dashboard
        </Link>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <Suspense fallback={<LabFallback />}>
        <Lab />
      </Suspense>
    </PageTransition>
  );
}
