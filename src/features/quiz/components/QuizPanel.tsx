import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import type { QuizQuestion } from '@/types/quiz';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import { useProgressStore } from '@/stores/progressStore';

export function QuizPanel({
  courseId,
  lessonId,
  questions,
  onPassed,
}: {
  courseId: string;
  lessonId: string;
  questions: QuizQuestion[];
  onPassed?: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [result, setResult] = useState<'passed' | 'failed' | null>(null);

  const passQuiz = useProgressStore((s) => s.passQuiz);
  const alreadyPassed = useProgressStore((s) => s.quizPassed(courseId, lessonId));

  const q = questions[index];
  const isCorrect = selected === q?.correctIndex;
  const passThreshold = Math.max(1, Math.ceil(questions.length * 0.6));

  const resetQuiz = () => {
    setIndex(0);
    setSelected(null);
    setRevealed(false);
    setCorrectCount(0);
    setResult(null);
  };

  const handleCheck = () => {
    if (selected === null || !q) return;
    setRevealed(true);
    if (selected === q.correctIndex) setCorrectCount((c) => c + 1);
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
      setRevealed(false);
      return;
    }

    const passed = correctCount >= passThreshold;
    if (passed) {
      passQuiz(courseId, lessonId);
      onPassed?.();
      setResult('passed');
    } else {
      setResult('failed');
    }
  };

  if (questions.length === 0) {
    return <p className="text-zinc-500">Sin cuestionario para esta lección.</p>;
  }

  if (alreadyPassed || result === 'passed') {
    return (
      <GlassPanel className="border-emerald-500/30 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
        <p className="mt-3 font-semibold text-emerald-400">Cuestionario aprobado</p>
        <p className="mt-1 text-sm text-zinc-400">Puedes marcar la lección como completada.</p>
      </GlassPanel>
    );
  }

  if (result === 'failed') {
    return (
      <GlassPanel className="text-center">
        <XCircle className="mx-auto h-10 w-10 text-red-400" />
        <p className="mt-3 font-semibold text-red-400">No alcanzaste el mínimo ({passThreshold} aciertos)</p>
        <Button variant="primary" className="mt-4" onClick={resetQuiz}>
          Reintentar
        </Button>
      </GlassPanel>
    );
  }

  return (
    <GlassPanel>
      <p className="text-xs uppercase tracking-wider text-zinc-500">
        Pregunta {index + 1} de {questions.length} · Aciertos: {correctCount}
      </p>
      <h3 className="mt-2 text-lg font-semibold">{q.question}</h3>

      <ul className="mt-4 space-y-2">
        {q.options.map((opt, i) => (
          <li key={opt}>
            <button
              type="button"
              disabled={revealed}
              onClick={() => setSelected(i)}
              className={cn(
                'w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors',
                selected === i ? 'border-accent-cyan bg-accent-cyan/10' : 'border-white/10 hover:bg-white/5',
                revealed && i === q.correctIndex && 'border-emerald-500/50 bg-emerald-500/10',
                revealed && selected === i && i !== q.correctIndex && 'border-red-500/50 bg-red-500/10'
              )}
            >
              {opt}
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-4 flex gap-2 rounded-xl bg-white/5 p-4 text-sm"
          >
            {isCorrect ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            ) : (
              <XCircle className="h-5 w-5 shrink-0 text-red-400" />
            )}
            <p className="text-zinc-300">{q.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex gap-2">
        {!revealed ? (
          <Button variant="primary" disabled={selected === null} onClick={handleCheck}>
            Comprobar
          </Button>
        ) : (
          <Button variant="primary" onClick={handleNext}>
            {index < questions.length - 1 ? 'Siguiente' : 'Finalizar'}
          </Button>
        )}
      </div>

      <p className="mt-3 text-xs text-zinc-500">
        Necesitas al menos {passThreshold} de {questions.length} correctas.
      </p>
    </GlassPanel>
  );
}
