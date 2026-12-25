-- SURI 2.0 (NOT applied anywhere yet): daily AI quota per user, enforced on the server.
-- Only a counter is stored: no prompts, no answers, no document content.
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day     date not null default current_date,
  n       integer not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
create policy "ai_usage_select_own" on public.ai_usage for select using (auth.uid() = user_id);
-- no insert/update/delete policy on purpose: users cannot reset their own counter

create or replace function public.ai_usage_take(p_limit integer)
returns integer language plpgsql security definer set search_path = '' as $$
declare v integer; lim integer := least(greatest(coalesce(p_limit, 0), 0), 500);
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  insert into public.ai_usage as u (user_id, day, n) values (auth.uid(), current_date, 1)
  on conflict (user_id, day) do update set n = u.n + 1 where u.n < lim
  returning u.n into v;
  return coalesce(v, -1); -- -1 = limit reached
end $$;
revoke all on function public.ai_usage_take(integer) from public, anon;
grant execute on function public.ai_usage_take(integer) to authenticated;
