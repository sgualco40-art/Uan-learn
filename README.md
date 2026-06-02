# UAN Learn

Plataforma educativa multi-curso para la UAN:

| Curso | Libro | ID |
|-------|-------|-----|
| **Sistemas Dinámicos** | Close, Frederick & Newell | `close-dynamic-systems` |
| **Señales y Sistemas** | Oppenheim, Willsky & Nawab | `oppenheim-signals` |

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS · Framer Motion · Zustand · uPlot · React Flow
- Supabase (auth y progreso opcional)

## Inicio rápido

```bash
cd dynalearn
npm install
npm run dev
```

Abre **http://localhost:5173**

## Rutas principales

| Ruta | Descripción |
|------|-------------|
| `/` | Landing con ambos cursos |
| `/cursos` | Catálogo |
| `/cursos/:courseId` | Vista del curso |
| `/cursos/:courseId/:moduleId/leccion/:lessonId` | Lección (teoría · visual · quiz · lab) |
| `/cursos/:courseId/certificado/:blockId` | Certificado por bloque |
| `/dashboard` | Progreso global y por curso |
| `/lab/:simId` | Laboratorio directo |

Las rutas antiguas `/curso/...` redirigen al curso de Sistemas Dinámicos.

## Supabase

Ejecuta en **SQL Editor** (en orden):

1. `supabase/schema.sql`
2. `supabase/schema-v2-profiles.sql`
3. `supabase/schema-v3-certificates.sql`
4. `supabase/schema-v4-multi-course.sql` ← progreso por curso

## Progreso

- Local: clave `uanlearn-progress` (migra automáticamente desde `dynalearn-progress`)
- Nube: columna `courses_progress` (JSON por curso)
