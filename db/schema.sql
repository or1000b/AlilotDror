-- Alilot Dror: database setup for a new, empty Supabase project (PostgreSQL).
-- Run once, whole. It either finishes completely or changes nothing.
--
-- Who can do what:
--   visitor        sees non-draft episodes, characters, links, texts, and pages of free published episodes
--   signed-in user also sees their own profile and purchases, and pages of episodes they bought
--   the site owner edits everything from the Supabase dashboard
--   purchases      are written only by the payment server (service_role), never by the browser

begin;

create schema private;   -- not reachable from the browser

-- ---------- content ----------

create type public.episode_status as enum ('draft', 'soon', 'published');

create table public.episodes (
  id           bigint generated always as identity primary key,
  number       integer not null unique check (number > 0),
  title        text not null,
  summary      text not null default '',
  cover_path   text,                                   -- file in the "images" bucket
  status       public.episode_status not null default 'draft',
  price_ils    numeric(8,2) not null default 0 check (price_ils >= 0),   -- 0 = free
  published_at date                                    -- shown to readers; does not publish by itself
);

create table public.pages (
  id          bigint generated always as identity primary key,
  episode_id  bigint not null references public.episodes on delete cascade,
  page_number integer not null check (page_number > 0),
  image_path  text not null unique,                    -- file in the private "comic-pages" bucket
  width       integer check (width > 0),
  height      integer check (height > 0),
  alt_text    text not null default '',
  -- deferrable: lets one UPDATE shift page numbers to make room for a page
  unique (episode_id, page_number) deferrable initially immediate
);

create table public.characters (
  id          bigint generated always as identity primary key,
  name        text not null,
  role        text not null default '',
  description text not null default '',
  image_path  text,
  sort_order  integer not null default 0
);

create table public.episode_characters (
  episode_id   bigint not null references public.episodes on delete cascade,
  character_id bigint not null references public.characters on delete cascade,
  primary key (episode_id, character_id)
);
create index on public.episode_characters (character_id);

create table public.links (
  id         bigint generated always as identity primary key,
  label      text not null,
  url        text not null,
  sort_order integer not null default 0
);

create table public.site_settings (
  id             boolean primary key default true check (id),   -- one row only
  title          text not null,
  tagline        text not null default '',
  about_series   text not null default '',
  about_creators text not null default ''
);
insert into public.site_settings (title, tagline) values ('עלילות דרור', 'סדרת קומיקס בעברית');

-- ---------- users ----------
-- Email and password live in Supabase's own auth.users. This holds only what the site adds.

create table public.profiles (
  id           uuid primary key references auth.users on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 60),
  created_at   timestamptz not null default now()
);

create function private.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'display_name', ''), 60));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
for each row execute function private.handle_new_user();

-- ---------- purchases ----------

create type public.purchase_status as enum ('pending', 'paid', 'refunded');

create table public.purchases (
  id           bigint generated always as identity primary key,
  -- the sale record stays when a user deletes their account
  user_id      uuid references public.profiles on delete set null,
  -- an episode that has purchases cannot be deleted
  episode_id   bigint not null references public.episodes on delete restrict,
  status       public.purchase_status not null default 'pending',
  amount_ils   numeric(8,2) not null check (amount_ils >= 0),   -- price at the time of purchase
  provider     text,                                   -- payment company; card details are never stored
  provider_ref text,                                   -- the payment company's transaction id
  created_at   timestamptz not null default now(),
  paid_at      timestamptz,
  refunded_at  timestamptz,
  unique (provider, provider_ref),                     -- one payment cannot be recorded twice
  check (status = 'pending' or paid_at is not null),
  check ((status = 'refunded') = (refunded_at is not null))
);
-- A user owns an episode once. After a refund they can buy it again.
create unique index purchases_one_paid on public.purchases (user_id, episode_id) where status = 'paid';
create index on public.purchases (episode_id);

-- For the owner: who bought what. In the private schema, because it shows emails.
create view private.purchase_report as
select e.number as episode_number, e.title as episode_title,
       u.email, p.display_name, b.status, b.amount_ils, b.paid_at, b.refunded_at, b.provider_ref
from public.purchases b
join public.episodes e on e.id = b.episode_id
left join public.profiles p on p.id = b.user_id
left join auth.users u on u.id = b.user_id;

-- ---------- access rules ----------

create function private.owns_episode(ep bigint) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.purchases
                 where user_id = (select auth.uid()) and episode_id = ep and status = 'paid')
$$;

create function private.can_read_episode(ep bigint) returns boolean
language sql stable security definer set search_path = '' as $$
  select private.owns_episode(ep)
      or exists (select 1 from public.episodes where id = ep and status = 'published' and price_ils = 0)
$$;

revoke execute on all functions in schema private from public;
grant execute on function private.owns_episode, private.can_read_episode to anon, authenticated;

alter table public.episodes           enable row level security;
alter table public.pages              enable row level security;
alter table public.characters         enable row level security;
alter table public.episode_characters enable row level security;
alter table public.links              enable row level security;
alter table public.site_settings      enable row level security;
alter table public.profiles           enable row level security;
alter table public.purchases          enable row level security;

create policy "non-draft or bought" on public.episodes for select to anon, authenticated
  using (status <> 'draft' or private.owns_episode(id));
create policy "free or bought" on public.pages for select to anon, authenticated
  using (private.can_read_episode(episode_id));
create policy "everyone" on public.characters    for select to anon, authenticated using (true);
create policy "everyone" on public.links         for select to anon, authenticated using (true);
create policy "everyone" on public.site_settings for select to anon, authenticated using (true);
create policy "of visible episodes" on public.episode_characters for select to anon, authenticated
  using (exists (select 1 from public.episodes e where e.id = episode_id));

create policy "own profile" on public.profiles for select to authenticated
  using (id = (select auth.uid()));
create policy "edit own profile" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "own purchases" on public.purchases for select to authenticated
  using (user_id = (select auth.uid()));

-- Table permissions, set explicitly so nothing depends on the project's defaults.
revoke all on public.episodes, public.pages, public.characters, public.episode_characters,
  public.links, public.site_settings, public.profiles, public.purchases from anon, authenticated;
grant select on public.episodes, public.pages, public.characters, public.episode_characters,
  public.links, public.site_settings to anon, authenticated;
grant select on public.profiles, public.purchases to authenticated;
grant update (display_name) on public.profiles to authenticated;
grant select, insert, update, delete on public.episodes, public.pages, public.characters,
  public.episode_characters, public.links, public.site_settings, public.profiles, public.purchases
  to service_role;

-- ---------- image storage ----------

insert into storage.buckets (id, name, public) values
  ('images', 'images', true),             -- covers and characters
  ('comic-pages', 'comic-pages', false);  -- comic pages, opened only through the rule below

-- A page file opens exactly when its row in public.pages is visible to the same user.
create policy "read allowed comic pages" on storage.objects for select to anon, authenticated
  using (bucket_id = 'comic-pages'
         and exists (select 1 from public.pages p where p.image_path = objects.name));

commit;
