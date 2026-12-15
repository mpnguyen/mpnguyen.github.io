-- Private blog: posts and assets readable only by allowlisted readers.
-- Applied to the private-blog Supabase project (ref noxvodljurzkturaivpc). Safe to re-run.
-- Readers are added separately:
--   insert into public.private_readers (email) values ('you@example.com');

create table if not exists public.private_readers (
  email text primary key
);
alter table public.private_readers enable row level security;
-- No policies: only the service role can read or change readers.

-- True when the signed-in user's email is on the reader list.
-- security definer so it can read private_readers despite its RLS.
create or replace function public.is_private_reader()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.private_readers r
    where lower(r.email) = lower(auth.jwt() ->> 'email')
  );
$$;
revoke all on function public.is_private_reader() from public, anon;
grant execute on function public.is_private_reader() to authenticated;

create table if not exists public.private_posts (
  slug        text primary key,
  title       text not null,
  description text,
  date        timestamptz not null default now(),
  updated     timestamptz,
  tags        text[] not null default '{}',
  markdown    text,
  html        text,
  published_at timestamptz not null default now()
);
alter table public.private_posts enable row level security;

drop policy if exists "readers can read posts" on public.private_posts;
create policy "readers can read posts"
  on public.private_posts for select
  to authenticated
  using (public.is_private_reader());

revoke all on public.private_posts from anon;

-- Assets live under private-posts/<slug>/...
insert into storage.buckets (id, name, public)
values ('private-posts', 'private-posts', false)
on conflict (id) do update set public = false;

drop policy if exists "readers can read private post assets" on storage.objects;
create policy "readers can read private post assets"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'private-posts' and public.is_private_reader());

-- Free projects pause after a week without "sufficient activity"; a constant RPC did not count.
-- .github/workflows/supabase-keepalive.yml reads this one-row table daily with the publishable key.
create table if not exists public.keepalive (
  id smallint primary key,
  note text not null
);
alter table public.keepalive enable row level security;
insert into public.keepalive (id, note) values (1, 'read daily by the keep-alive workflow')
  on conflict (id) do nothing;
revoke all on public.keepalive from anon, authenticated;
grant select on public.keepalive to anon;
create policy "anyone can read keepalive" on public.keepalive for select to anon using (true);
