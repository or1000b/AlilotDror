-- Alilot Dror: how many times each episode was opened. Run once, after 002-admin.sql.
--
-- Only numbers are kept, per episode and day: not who read, and no address or device.
-- Only an admin can read them. The site sends one view per episode, browser and day.

begin;

create table private.episode_views (
  episode_id bigint not null references public.episodes on delete cascade,
  day        date not null,                            -- in Israel
  views      integer not null default 0,
  primary key (episode_id, day)
);
alter table private.episode_views enable row level security;   -- no rules: only the functions below reach it

-- Counts a view of an episode that the caller may read. Admins are not counted.
create function public.record_view(ep bigint) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if private.is_admin() or not private.can_read_episode(ep) then return; end if;
  insert into private.episode_views as v (episode_id, day, views)
  values (ep, (now() at time zone 'Asia/Jerusalem')::date, 1)
  on conflict (episode_id, day) do update set views = v.views + 1;
end $$;
revoke execute on function public.record_view from public;
grant execute on function public.record_view to anon, authenticated;

create function public.admin_episode_views() returns table (episode_id bigint, views bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.is_admin() then raise insufficient_privilege using message = 'admins only'; end if;
  return query select v.episode_id, sum(v.views) from private.episode_views v group by v.episode_id;
end $$;
revoke execute on function public.admin_episode_views from public, anon;
grant execute on function public.admin_episode_views to authenticated;

commit;
