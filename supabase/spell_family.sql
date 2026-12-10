-- Turbo Spell family snapshot.
-- Run this once in the Supabase SQL editor for
-- https://idcpegmwgwbzbltpdppk.supabase.co
-- The site uses the anon key only. There is no password.
-- One row holds both children's coins, each child's progress,
-- and the admin word list. Row level security stays on.

create table if not exists public.spell_family (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  constraint spell_family_one_row check (id = 'family')
);

create or replace function public.spell_family_touch()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists spell_family_touch on public.spell_family;
create trigger spell_family_touch
  before insert or update on public.spell_family
  for each row execute function public.spell_family_touch();

revoke all on function public.spell_family_touch() from public, anon, authenticated;

alter table public.spell_family enable row level security;

grant select, insert, update on table public.spell_family to anon;

drop policy if exists spell_family_select on public.spell_family;
create policy spell_family_select on public.spell_family
  for select to anon
  using (id = 'family');

drop policy if exists spell_family_insert on public.spell_family;
create policy spell_family_insert on public.spell_family
  for insert to anon
  with check (id = 'family');

drop policy if exists spell_family_update on public.spell_family;
create policy spell_family_update on public.spell_family
  for update to anon
  using (id = 'family')
  with check (id = 'family');
