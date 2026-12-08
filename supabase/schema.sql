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

-- Free projects pause after a week without activity. .github/workflows/supabase-keepalive.yml
-- calls this every few days with the publishable key; it reads nothing.
create or replace function public.ping()
returns text
language sql
stable
set search_path = ''
as $$ select 'pong'::text $$;
grant execute on function public.ping() to anon;
