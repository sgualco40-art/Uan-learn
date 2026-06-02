# Publicar DynaLearn en Vercel (link para el celular)

Al terminar tendrás una URL como:

**`https://dynalearn-xxxx.vercel.app`**

Esa URL funciona en celular, tablet y cualquier red (no hace falta estar en la misma Wi‑Fi).

---

## Método recomendado: Vercel + GitHub

### Paso 1 — Subir el código a GitHub

1. Crea una cuenta en [github.com](https://github.com) si no tienes.
2. Crea un repositorio nuevo (ej. `dynalearn`), **vacío**, sin README.
3. En tu PC, abre **Git Bash** o instala Git: [git-scm.com](https://git-scm.com/download/win).

En PowerShell (carpeta del proyecto):

```powershell
cd "c:\Users\Lafam\OneDrive\Desktop\UAN SIST DINA\UAN SIST SEÑAL\dynalearn"
git init
git add .
git commit -m "DynaLearn listo para producción"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/dynalearn.git
git push -u origin main
```

(Sustituye `TU-USUARIO` por tu usuario de GitHub.)

> Si subes toda la carpeta `UAN SIST DINA` (con `UAN SIST SEÑAL` dentro), en Vercel pon **Root Directory** = `UAN SIST SEÑAL/dynalearn`.
> Si subes **solo** el contenido de `dynalearn`, deja Root Directory vacío.

---

### Paso 2 — Crear proyecto en Vercel

1. Entra a [vercel.com](https://vercel.com) → **Sign Up** (puedes usar cuenta de GitHub).
2. **Add New…** → **Project**.
3. **Import** el repositorio `dynalearn`.
4. Configuración del build:

| Campo | Valor |
|--------|--------|
| Framework Preset | **Vite** |
| Root Directory | `dynalearn` solo si el repo no es la carpeta raíz; si subiste solo `dynalearn`, déjalo vacío |
| Build Command | `npm run build` |
| Output Directory | `dist` |

5. **Environment Variables** (obligatorio para login y progreso):

| Name | Value |
|------|--------|
| `VITE_SUPABASE_URL` | La misma URL de tu `.env` (termina en `.supabase.co`) |
| `VITE_SUPABASE_ANON_KEY` | La misma clave anon o `sb_publishable_...` de tu `.env` |

Cópialas desde tu archivo local `dynalearn/.env` (Project Settings → API en Supabase).

6. Pulsa **Deploy** y espera 1–3 minutos.

7. Vercel te muestra la URL → **esa es tu link para el celular**.

---

### Paso 3 — Configurar Supabase para producción

1. [Supabase Dashboard](https://supabase.com/dashboard) → tu proyecto.
2. **Authentication** → **URL Configuration**:
   - **Site URL**: `https://TU-PROYECTO.vercel.app`
   - **Redirect URLs** (añade una línea):
     - `https://TU-PROYECTO.vercel.app/**`
     - `https://TU-PROYECTO.vercel.app/login`
3. Guarda.

Sin esto, el login puede fallar en el celular aunque la página cargue.

---

### Paso 4 — Probar en el celular

Abre en el navegador del celular:

- `https://TU-PROYECTO.vercel.app`
- `https://TU-PROYECTO.vercel.app/login`
- `https://TU-PROYECTO.vercel.app/curso`

---

## Método alternativo: Vercel CLI (sin GitHub)

```powershell
cd "c:\Users\Lafam\OneDrive\Desktop\UAN SIST DINA\UAN SIST SEÑAL\dynalearn"
npm install
npx vercel login
npx vercel
```

Responde las preguntas (proyecto nuevo, carpeta actual). Luego añade variables en el dashboard de Vercel → **Settings** → **Environment Variables** (las mismas `VITE_*`) y vuelve a desplegar:

```powershell
npx vercel --prod
```

---

## Dominio UAN (opcional)

En Vercel → proyecto → **Settings** → **Domains** → añade por ejemplo `dynalearn.uan.edu.co`.

TI de la universidad debe crear un **CNAME** apuntando al dominio que indique Vercel.

---

## Si el build falla en Vercel

- Revisa que existan `package.json` y `npm run build` en la raíz del proyecto importado.
- Variables `VITE_*` deben estar en **Production**, no solo Preview.
- En **Deployments** → el deploy fallido → **Building** → lee el log.

---

## Resumen

| Qué quieres | Dónde |
|-------------|--------|
| Link público celular | URL que da Vercel tras Deploy |
| Variables de entorno | Vercel → Settings → Environment Variables |
| Login en producción | Supabase → URL Configuration con tu URL de Vercel |

Cuando tengas la URL de Vercel, compártela con los estudiantes; no necesitan instalar nada.
