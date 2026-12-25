begin;
create table if not exists public.sprout_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null check (revision > 0),
  progress jsonb not null check (jsonb_typeof(progress)='object' and octet_length(progress::text)<=4000000)
);
alter table public.sprout_progress enable row level security;
revoke all on public.sprout_progress from public, anon, authenticated;
grant select, insert, update on public.sprout_progress to authenticated;
drop policy if exists sprout_owner on public.sprout_progress;
create policy sprout_owner on public.sprout_progress for all to authenticated
 using ((select auth.uid()) = user_id)
 with check ((select auth.uid()) = user_id);
commit;
