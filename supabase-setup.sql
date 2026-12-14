-- Transport rules trainer: one row of saved progress per signed-in user.
-- Run once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.trainer_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.trainer_progress enable row level security;

-- Each person can only see and change their own row.
drop policy if exists "read own progress" on public.trainer_progress;
create policy "read own progress" on public.trainer_progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "add own progress" on public.trainer_progress;
create policy "add own progress" on public.trainer_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "update own progress" on public.trainer_progress;
create policy "update own progress" on public.trainer_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

grant select, insert, update on public.trainer_progress to authenticated;
