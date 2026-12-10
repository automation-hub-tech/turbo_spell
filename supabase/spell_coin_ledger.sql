-- Turbo Spell coin ledger.
-- Run this once in the Supabase SQL editor for
-- https://idcpegmwgwbzbltpdppk.supabase.co
-- The site uses the anon key only. There is no password.
-- Each row is one increase or decrease. Darren and Jasper stay separate.
-- A child's coins are the sum of that child's amount column.
-- The anon key can read and insert rows. It cannot change or delete them.

create table if not exists public.spell_coin_ledger (
  id text primary key,
  child_id text not null,
  amount integer not null,
  happened_at timestamptz not null default now(),
  kind text not null,
  word_id text,
  word_display text,
  note text,
  day date,
  constraint spell_coin_ledger_child_check check (child_id in ('darren', 'jasper')),
  constraint spell_coin_ledger_amount_check check (amount <> 0),
  constraint spell_coin_ledger_kind_check check (kind in ('word', 'garage', 'adjust', 'opening', 'reset'))
);

create index if not exists spell_coin_ledger_child_time
  on public.spell_coin_ledger (child_id, happened_at);

alter table public.spell_coin_ledger enable row level security;

revoke all on table public.spell_coin_ledger from public, anon, authenticated;
grant select, insert on table public.spell_coin_ledger to anon;

drop policy if exists spell_coin_ledger_select on public.spell_coin_ledger;
create policy spell_coin_ledger_select on public.spell_coin_ledger
  for select to anon
  using (true);

drop policy if exists spell_coin_ledger_insert on public.spell_coin_ledger;
create policy spell_coin_ledger_insert on public.spell_coin_ledger
  for insert to anon
  with check (
    child_id in ('darren', 'jasper')
    and amount <> 0
    and kind in ('word', 'garage', 'adjust', 'opening', 'reset')
  );
