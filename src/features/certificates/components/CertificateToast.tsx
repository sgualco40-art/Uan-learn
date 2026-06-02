import { Link } from 'react-router-dom';
import { Award, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getCourse } from '@/lib/courseData';
import { useProgressStore } from '@/stores/progressStore';
import { Button } from '@/components/ui/Button';
import { certificatePath } from '@/lib/coursePaths';

export function CertificateToast() {
  const pending = useProgressStore((s) => s.pendingCertificate);
  const clear = useProgressStore((s) => s.clearPendingCertificate);
  const block =
    pending?.courseId && pending?.blockId
      ? getCourse(pending.courseId)?.blocks.find((b) => b.id === pending.blockId)
      : null;

  return (
    <AnimatePresence>
      {block && pending && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm rounded-2xl border border-accent-cyan/30 bg-zinc-900/95 p-4 shadow-xl backdrop-blur"
        >
          <button
            type="button"
            onClick={clear}
            className="absolute right-3 top-3 text-zinc-500 hover:text-white"
            aria-label="Cerrar"
          >
            <X className="h-4 w-4" />
          </button>
          <Award className="h-8 w-8 text-accent-cyan" />
          <p className="mt-2 font-semibold">¡Bloque completado!</p>
          <p className="mt-1 text-sm text-zinc-400">{block.title}</p>
          <Link
            to={certificatePath(pending.courseId, pending.blockId)}
            onClick={clear}
          >
            <Button variant="primary" className="mt-3 w-full">
              Ver certificado
            </Button>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
