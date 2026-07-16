-- =========================================================
-- EL PASAPORTE DEL CAFÉ · Esquema de base de datos (Supabase)
-- =========================================================
-- Cómo usar: Supabase Dashboard -> SQL Editor -> pega este archivo
-- completo -> Run. Es seguro volver a correrlo (usa IF NOT EXISTS
-- y DROP POLICY IF EXISTS) mientras estés iterando.
-- ---------------------------------------------------------

-- 1) PERFILES -------------------------------------------------
-- Se crea automáticamente cuando alguien se registra en Supabase Auth.
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  color text default '#A33B2E', -- color para distinguir a cada amigo en el mapa
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles: lectura para autenticados" on public.profiles;
create policy "profiles: lectura para autenticados"
  on public.profiles for select
  to authenticated
  using (true);

drop policy if exists "profiles: cada quien edita lo suyo" on public.profiles;
create policy "profiles: cada quien edita lo suyo"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id);

-- Trigger: crea el perfil automáticamente al registrarse
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2) CAFETERÍAS ------------------------------------------------
-- Las 19 cafeterías de la ruta (La Mariscal + La Floresta, Quito).
create table if not exists public.cafes (
  id uuid primary key default gen_random_uuid(),
  stamp_number smallint not null unique, -- orden en el pasaporte (1-19)
  name text not null,
  neighborhood text not null, -- 'La Mariscal' | 'La Floresta'
  address text,
  latitude double precision not null,
  longitude double precision not null,
  description text,
  instagram text,
  cover_image_url text,
  created_at timestamptz not null default now()
);

alter table public.cafes enable row level security;

drop policy if exists "cafes: lectura para autenticados" on public.cafes;
create policy "cafes: lectura para autenticados"
  on public.cafes for select
  to authenticated
  using (true);

drop policy if exists "cafes: escritura para autenticados" on public.cafes;
create policy "cafes: escritura para autenticados"
  on public.cafes for all
  to authenticated
  using (true)
  with check (true);

-- 3) VISITAS -----------------------------------------------------
-- Estado compartido de la pareja: una fila por cafetería, se va
-- actualizando cuando cualquiera de los dos marca "visitado".
create table if not exists public.visits (
  id uuid primary key default gen_random_uuid(),
  cafe_id uuid not null references public.cafes (id) on delete cascade unique,
  visited boolean not null default false,
  visited_at date,
  rating smallint check (rating between 1 and 5),
  notes text, -- descripción / reseña que dejan de la visita
  visited_by uuid references public.profiles (id),
  updated_at timestamptz not null default now()
);

alter table public.visits enable row level security;

drop policy if exists "visits: lectura para autenticados" on public.visits;
create policy "visits: lectura para autenticados"
  on public.visits for select
  to authenticated
  using (true);

drop policy if exists "visits: escritura para autenticados" on public.visits;
create policy "visits: escritura para autenticados"
  on public.visits for all
  to authenticated
  using (true)
  with check (true);

-- 4) RECUERDOS (fotos) --------------------------------------------
create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  cafe_id uuid not null references public.cafes (id) on delete cascade,
  user_id uuid references public.profiles (id),
  photo_url text not null,
  caption text,
  created_at timestamptz not null default now()
);

alter table public.memories enable row level security;

drop policy if exists "memories: lectura para autenticados" on public.memories;
create policy "memories: lectura para autenticados"
  on public.memories for select
  to authenticated
  using (true);

drop policy if exists "memories: escritura para autenticados" on public.memories;
create policy "memories: escritura para autenticados"
  on public.memories for all
  to authenticated
  using (true)
  with check (true);

-- 5) UBICACIONES ADICIONALES (trabajos de la pareja) ---------------
create table if not exists public.locations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id),
  label text not null, -- ej. "Trabajo de María"
  kind text not null default 'trabajo', -- 'trabajo' | 'casa' | 'otro'
  latitude double precision not null,
  longitude double precision not null,
  icon_color text default '#2F5233',
  created_at timestamptz not null default now()
);

alter table public.locations enable row level security;

drop policy if exists "locations: lectura para autenticados" on public.locations;
create policy "locations: lectura para autenticados"
  on public.locations for select
  to authenticated
  using (true);

drop policy if exists "locations: escritura para autenticados" on public.locations;
create policy "locations: escritura para autenticados"
  on public.locations for all
  to authenticated
  using (true)
  with check (true);

-- 6) VISTA DE PROGRESO --------------------------------------------
create or replace view public.passport_progress as
select
  count(*) filter (where v.visited) as visitadas,
  count(*) as total,
  round(100.0 * count(*) filter (where v.visited) / nullif(count(*), 0), 1) as porcentaje
from public.cafes c
left join public.visits v on v.cafe_id = c.id;

-- 7) STORAGE: bucket para fotos de recuerdos -----------------------
insert into storage.buckets (id, name, public)
values ('memories', 'memories', true)
on conflict (id) do nothing;

drop policy if exists "memories bucket: lectura pública" on storage.objects;
create policy "memories bucket: lectura pública"
  on storage.objects for select
  using (bucket_id = 'memories');

drop policy if exists "memories bucket: subida autenticados" on storage.objects;
create policy "memories bucket: subida autenticados"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'memories');

drop policy if exists "memories bucket: borrado autenticados" on storage.objects;
create policy "memories bucket: borrado autenticados"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'memories');

-- 8) Crea automáticamente una fila en "visits" por cada cafetería nueva
create or replace function public.handle_new_cafe()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.visits (cafe_id, visited) values (new.id, false)
  on conflict (cafe_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_cafe_created on public.cafes;
create trigger on_cafe_created
  after insert on public.cafes
  for each row execute procedure public.handle_new_cafe();

-- =========================================================
-- Listo. Ahora corre supabase/seed.sql para cargar las 19
-- cafeterías (revisa y ajusta direcciones/coordenadas reales).
-- =========================================================
