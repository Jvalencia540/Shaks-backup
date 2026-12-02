-- Solicitudes de prueba gratis que llegan desde la landing (/landing).
-- Cualquier visitante (sin sesión) puede enviar una; solo el admin las lee y las marca.
-- Ejecutar una vez en Supabase: SQL Editor → pegar → Run.

begin;

create table if not exists public.solicitudes (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(nombre) between 2 and 80),
  restaurante text not null check (char_length(restaurante) between 2 and 80),
  telefono text not null check (telefono ~ '^[0-9 +()-]{7,20}$'),
  ciudad text not null check (char_length(ciudad) between 2 and 60),
  mesas int check (mesas is null or mesas between 1 and 200),
  plan text not null default 'pro' check (plan in ('basico', 'pro')),
  mensaje text check (mensaje is null or char_length(mensaje) <= 500),
  acepta_datos boolean not null check (acepta_datos),
  estado text not null default 'nueva' check (estado in ('nueva', 'contactada', 'descartada')),
  created_at timestamptz not null default now()
);

alter table public.solicitudes enable row level security;

drop policy if exists "solicitudes: cualquiera envía" on public.solicitudes;
create policy "solicitudes: cualquiera envía" on public.solicitudes
  for insert to anon, authenticated
  with check (estado = 'nueva');

drop policy if exists "solicitudes: admin lee" on public.solicitudes;
create policy "solicitudes: admin lee" on public.solicitudes
  for select to authenticated
  using (public.es_admin());

drop policy if exists "solicitudes: admin actualiza" on public.solicitudes;
create policy "solicitudes: admin actualiza" on public.solicitudes
  for update to authenticated
  using (public.es_admin())
  with check (public.es_admin());

grant insert on public.solicitudes to anon, authenticated;
grant select, update on public.solicitudes to authenticated;

commit;

-- Para que la API vea la tabla nueva de inmediato:
notify pgrst, 'reload schema';
