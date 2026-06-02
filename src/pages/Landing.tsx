import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, LogIn, Radio, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { catalog } from '@/lib/courseData';
import { coursePath } from '@/lib/coursePaths';

export function Landing() {
  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-accent-cyan/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <section className="relative py-12 text-center md:py-20">
        <Badge tone="cyan">UAN · {catalog.platformName}</Badge>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight md:text-6xl"
        >
          Dos cursos, una plataforma con{' '}
          <span className="text-gradient">simulaciones en vivo</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="mx-auto mt-6 max-w-xl text-zinc-400 md:text-lg"
        >
          {catalog.tagline}. Teoría visual, módulos por capítulo y laboratorios interactivos.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link to="/login">
            <Button variant="primary">
              <LogIn className="h-4 w-4" />
              Iniciar sesión / Registrarse
            </Button>
          </Link>
          <Link to="/cursos">
            <Button variant="secondary">
              Explorar cursos
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="secondary">Dashboard</Button>
          </Link>
          <Link to="/lab/mass-spring-damper">
            <Button variant="secondary">
              <Sparkles className="h-4 w-4" />
              Probar laboratorio
            </Button>
          </Link>
        </motion.div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-2">
        {catalog.courses.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.08 }}
          >
            <Link
              to={coursePath(c.id)}
              className="glass block rounded-2xl p-6 text-left transition-shadow hover:shadow-glow"
            >
              <div className="flex items-center gap-3">
                {c.icon === 'radio' ? (
                  <Radio className="h-8 w-8 text-amber-400" />
                ) : (
                  <Activity className="h-8 w-8 text-accent-cyan" />
                )}
                <div>
                  <h3 className="font-semibold">{c.title}</h3>
                  <p className="text-sm text-zinc-400">{c.subtitle}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-zinc-500">
                {c.moduleCount} módulos · {c.labCount} laboratorios
              </p>
            </Link>
          </motion.div>
        ))}
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { title: 'Módulos por capítulo', desc: 'Ruta guiada alineada a cada libro de texto.' },
          { title: 'Simulaciones interactivas', desc: 'Labs en el navegador con parámetros en tiempo real.' },
          { title: 'Tema oscuro premium', desc: 'Experiencia tipo Coursera con estética Apple.' },
        ].map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 + i * 0.08 }}
            className="glass rounded-2xl p-6 text-left"
          >
            <h3 className="font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-zinc-400">{f.desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
