# Desplegar DynaLearn en producción

## Vercel (recomendado)

1. Sube el repo a GitHub (carpeta `dynalearn` como raíz del proyecto o monorepo).
2. En [vercel.com](https://vercel.com) → **Add Project** → importa el repo.
3. **Root Directory**: `dynalearn` (si el repo incluye la carpeta padre).
4. **Environment variables**:
   - `VITE_SUPABASE_URL` = URL de tu proyecto Supabase
   - `VITE_SUPABASE_ANON_KEY` = clave anon o publishable
5. Deploy. La URL será `https://tu-proyecto.vercel.app`.

## Netlify

1. **Build command**: `npm run build`
2. **Publish directory**: `dist`
3. Archivo `_redirects` en `public/`:

```
/*    /index.html   200
```

4. Mismas variables `VITE_*` que en Vercel.

## Dominio UAN

En Vercel/Netlify → **Domains** → añade un subdominio acordado con TI (ej. `dynalearn.uan.edu.co`):

1. CNAME desde DNS institucional hacia el host del proveedor.
2. Espera propagación DNS (hasta 48 h).
3. HTTPS se activa automáticamente.

## Supabase en producción

Ejecuta en orden en **SQL Editor**:

1. `supabase/schema.sql`
2. `supabase/schema-v2-profiles.sql`
3. `supabase/schema-v3-certificates.sql`

En **Authentication → URL Configuration**, añade la URL de producción en **Site URL** y **Redirect URLs**.

## Comprobar el deploy

- `/` carga la landing
- `/login` funciona con Supabase
- `/dashboard` muestra certificados por bloque
- `/lab/block-diagram` abre el editor React Flow
