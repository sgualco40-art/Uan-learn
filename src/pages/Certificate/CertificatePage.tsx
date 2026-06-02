import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Award, Download } from 'lucide-react';
import { PageTransition } from '@/components/motion/PageTransition';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { catalog, getCourse, isCertificateEarned } from '@/lib/courseData';
import { coursePath } from '@/lib/coursePaths';
import { useAuthStore } from '@/stores/authStore';
import { useProgressStore } from '@/stores/progressStore';
import { selectCompletedLessons, selectEarnedCertificates } from '@/lib/progressSelectors';
import { isBlockComplete } from '@/lib/blockProgress';

export function CertificatePage() {
  const { courseId, blockId } = useParams<{ courseId: string; blockId: string }>();
  const user = useAuthStore((s) => s.user);
  const course = courseId ? getCourse(courseId) : undefined;
  const completedLessons = useProgressStore(selectCompletedLessons(courseId ?? ''));
  const earnedCertificates = useProgressStore(selectEarnedCertificates(courseId ?? ''));

  useEffect(() => {
    if (courseId) useProgressStore.getState().syncEarnedCertificates(courseId);
  }, [courseId]);

  const block = course?.blocks.find((b) => b.id === blockId);
  const hasEarned =
    courseId && blockId
      ? isCertificateEarned(earnedCertificates, courseId, blockId)
      : false;
  const complete =
    courseId && blockId
      ? isBlockComplete(courseId, blockId, completedLessons)
      : false;

  const handlePrint = () => window.print();

  if (!block || !course || !courseId) {
    return (
      <PageTransition>
        <p className="text-zinc-400">Bloque no encontrado.</p>
        <Link to="/dashboard" className="mt-4 inline-block text-accent-cyan">
          Volver al dashboard
        </Link>
      </PageTransition>
    );
  }

  if (!hasEarned && !complete) {
    return (
      <PageTransition>
        <GlassPanel className="max-w-lg">
          <p className="text-zinc-400">
            Aún no has completado este bloque. Termina todas sus lecciones para obtener el
            certificado.
          </p>
          <Link to={coursePath(courseId)} className="mt-4 inline-block text-accent-cyan">
            Ir al curso
          </Link>
        </GlassPanel>
      </PageTransition>
    );
  }

  const studentName = user?.email?.split('@')[0] ?? 'Estudiante UAN Learn';
  const date = new Date().toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <PageTransition>
      <div className="certificate-print mx-auto max-w-2xl">
        <GlassPanel className="border-accent-cyan/20 bg-gradient-to-br from-accent-cyan/5 to-accent-violet/5 p-8 text-center print:border print:bg-white print:text-black">
          <Award className="mx-auto h-14 w-14 text-accent-cyan print:text-black" />
          <p className="mt-4 text-xs uppercase tracking-[0.2em] text-zinc-500 print:text-gray-600">
            {catalog.platformName} · UAN
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight md:text-3xl">Certificado</h1>
          <p className="mt-6 text-sm text-zinc-400 print:text-gray-700">Se certifica que</p>
          <p className="mt-2 text-xl font-semibold text-accent-cyan print:text-black">
            {studentName}
          </p>
          <p className="mt-6 text-sm text-zinc-300 print:text-gray-800">
            completó el bloque del curso
          </p>
          <p className="mt-2 text-lg font-semibold">{block.title}</p>
          <p className="mt-2 text-sm text-zinc-500">{course.title}</p>
          <p className="mt-8 text-xs text-zinc-500">{date}</p>
        </GlassPanel>

        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <Button variant="primary" onClick={handlePrint}>
            <Download className="h-4 w-4" />
            Imprimir / PDF
          </Button>
          <Link to="/dashboard">
            <Button variant="secondary">Dashboard</Button>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
