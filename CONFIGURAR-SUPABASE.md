# Arreglar «API key inválida»

El correo `estudiante@uan.com` y la contraseña **están bien**. El error es solo la **clave del proyecto** en `.env`.

## Paso 1 — Copiar la clave correcta (en Supabase)

1. [Dashboard](https://supabase.com/dashboard) → proyecto **dwxaksnoozroppjuwitk**
2. **Project Settings** (engranaje) → **API**
3. Busca **una** de estas (la que esté disponible):

| En el panel | Pégala en `.env` como |
|-------------|------------------------|
| **Publishable key** (`sb_publishable_...`) | `VITE_SUPABASE_ANON_KEY=` |
| **anon** **public** (empieza con `eyJ...`) | `VITE_SUPABASE_ANON_KEY=` |

4. Si **anon** aparece **Disabled / Deshabilitada**:
   - Actívala con el interruptor, **o**
   - Usa la **Publishable key** nueva

5. **No uses** `service_role` ni la contraseña de la base de datos.

## Paso 2 — Archivo `.env` (ejemplo correcto)

```env
VITE_SUPABASE_URL=https://dwxaksnoozroppjuwitk.supabase.co
VITE_SUPABASE_ANON_KEY=la_clave_completa_sin_espacios
```

- La URL debe terminar en **`.supabase.co`** (con **o** al final).
- La clave es **una sola línea** larga.

## Paso 3 — Reiniciar (obligatorio)

```powershell
cd "c:\Users\Lafam\OneDrive\Desktop\UAN SIST DINA\dynalearn"
npm run dev
```

## Certificados en la nube (opcional)

Ejecuta también `supabase/schema-v3-certificates.sql` para guardar certificados por bloque en `user_progress`.

## Paso 4 — Probar antes de registrarte

1. Abre http://localhost:5173/login  
2. Clic en **「Probar conexión con Supabase」**  
3. Debe decir: **「Conexión correcta. Ya puedes registrarte.」**  
4. Luego **Registrarse** con tu correo y contraseña

## Si el proyecto está pausado

Dashboard → **Restore project** / reactivar proyecto (plan gratuito).

## Tablas y perfiles

1. SQL Editor → ejecutar `supabase/schema.sql`
2. Luego ejecutar `supabase/schema-v2-profiles.sql`
3. Hazte instructor (cambia el correo):

```sql
update public.profiles set role = 'instructor'
where email = 'estudiante@uan.edu.co';
```

Panel docente: http://localhost:5173/docente
