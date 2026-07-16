# ☕ El Pasaporte del Café — Quito

App web para que ustedes dos lleven el seguimiento de las 19 cafeterías de la
ruta "Pasaporte del Café" (La Mariscal + La Floresta, Quito): mapa con las
cafeterías y sus dos trabajos, estado visitada/pendiente, calificación,
reseña y una galería de recuerdos con fotos.

**Stack:** Next.js 14 (App Router + TypeScript) + Tailwind CSS · Supabase
(PostgreSQL, Auth, Storage, API).

---

## 1. Instalar dependencias

```bash
npm install
```

## 2. Crear el proyecto en Supabase

1. Entra a https://app.supabase.com y crea un proyecto nuevo (gratis).
2. Ve a **Project Settings → API** y copia:
   - `Project URL`
   - `anon public key`
3. Copia `.env.local.example` a `.env.local` y pega esos valores:

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx
```

## 3. Crear las tablas (SQL Editor de Supabase)

1. Abre **SQL Editor** en el dashboard de Supabase.
2. Pega y ejecuta todo el contenido de [`supabase/schema.sql`](./supabase/schema.sql).
   Esto crea las tablas `profiles`, `cafes`, `visits`, `memories`,
   `locations`, la vista `passport_progress`, las políticas de Row Level
   Security y el bucket de Storage `memories`.
3. Pega y ejecuta [`supabase/seed.sql`](./supabase/seed.sql) para cargar las
   19 cafeterías.

   ⚠️ **Importante:** solo pude confirmar públicamente 3 nombres reales
   (Black Chuspa, Café Bajo el Árbol, Noon). Las otras 16 filas quedan como
   marcador de posición ("Cafetería La Mariscal 4", etc.) con coordenadas
   aproximadas dentro del barrio correcto para que el mapa funcione de
   inmediato. Reemplázalas con los nombres, direcciones y coordenadas
   exactas de tu librito físico del pasaporte — puedes editarlas desde el
   **Table Editor** de Supabase (tabla `cafes`) sin tocar código.

## 4. Habilitar autenticación por correo/contraseña

En **Authentication → Providers**, confirma que "Email" esté activado. Si no
quieres confirmación por correo (para agilizar el registro de ustedes dos),
puedes desactivar "Confirm email" en **Authentication → Settings**.

Luego, desde la app (`/login`), cada uno crea su cuenta con "¿Primera vez?
Crea tu cuenta". Se crea automáticamente su fila en `profiles` (vía trigger).

## 5. Agregar las 2 ubicaciones de trabajo

Una vez que ambos tengan cuenta, entra a **Perfil** dentro de la app y agrega
la ubicación de trabajo de cada quien (nombre + latitud + longitud, que se
obtienen abriendo el lugar en Google Maps y copiando las coordenadas). Se
guardan en la tabla `locations` y aparecen automáticamente en el mapa.

## 6. Correr la app

```bash
npm run dev
```

Abre http://localhost:3000

---

## Estructura del proyecto

```
app/
  page.tsx                     Inicio: qué es el pasaporte del café
  login/page.tsx                Login / registro
  auth/callback/route.ts        Callback de Supabase Auth
  (app)/layout.tsx              Layout con navbar para rutas privadas
  (app)/mapa/page.tsx           Mapa con filtros (todas/visitadas/pendientes)
  (app)/cafeterias/page.tsx     Lista de las 19 cafeterías
  (app)/cafeterias/[id]/page.tsx  Detalle: marcar visita, calificar, fotos
  (app)/recuerdos/page.tsx      Galería de recuerdos agrupada por cafetería
  (app)/perfil/page.tsx         Perfil + ubicaciones de trabajo

components/
  cafe/        CafeCard, VisitForm, PhotoUpload, MemoryGrid, StarRating, PassportStamp
  map/         CoffeeMap (Leaflet), MapFilters
  layout/      Navbar
  auth/        AuthForm
  ui/          Button, Card

hooks/
  useAuth.tsx       contexto de sesión + perfil
  useCafes.ts       cafeterías + visitas (marcar visitado, calificar)
  useMemories.ts    fotos de recuerdos (subir/eliminar)
  useLocations.ts   ubicaciones de trabajo

lib/
  supabase/    clientes de Supabase (browser, server, middleware)
  queries/     todos los métodos CRUD contra la base de datos
  types/       tipos TypeScript de la base de datos

supabase/
  schema.sql   tablas + RLS + bucket de Storage
  seed.sql     datos iniciales de las 19 cafeterías
```

## Escalar la app

- **Más cafeterías o rutas nuevas**: solo se agregan filas en `cafes`; el
  trigger crea automáticamente su fila en `visits`.
- **Más personas en el pasaporte**: el modelo de datos ya separa
  `profiles` de `visits`/`memories`, así que agregar un tercer usuario no
  requiere cambios de esquema.
- **Tipos generados**: cuando quieras tipos 100% sincronizados con tu
  base real, corre `npx supabase gen types typescript --project-id TU_ID
  > lib/types/database.ts` (reemplaza el archivo manual que dejamos aquí).
- **Producción**: despliega en Vercel y agrega las mismas variables de
  entorno de `.env.local` en el dashboard del proyecto.
