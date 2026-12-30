-- Alilot Dror: user permissions. Run once, after schema.sql.
--
-- profiles.role is 'user' or 'admin'. An admin can add, edit and remove episodes, pages,
-- characters, links and site texts, upload images, and block or delete users.
-- Nobody can change a role from the site, an admin included: only from the Supabase dashboard.

begin;

create type public.user_role as enum ('user', 'admin');
-- Users may update only display_name (column permission in schema.sql), so not their own role.
alter table public.profiles add column role public.user_role not null default 'user';

create function private.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin')
$$;
revoke execute on function private.is_admin from public;
grant execute on function private.is_admin to authenticated;

-- ---------- editing the site ----------

alter table public.site_settings
  add column business_name    text not null default '',
  add column business_tax_id  text not null default '',
  add column business_address text not null default '',
  add column business_email   text not null default '',
  add column business_phone   text not null default '';

-- An empty address hides the link. Anything else must be a web or mail address.
alter table public.links add constraint links_url_kind check (url = '' or url ~* '^(https?://|mailto:)');

grant insert, update, delete on public.episodes, public.pages, public.characters,
  public.episode_characters, public.links to authenticated;
grant update on public.site_settings to authenticated;

create policy "admin edits" on public.episodes for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin edits" on public.pages for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin edits" on public.characters for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin edits" on public.episode_characters for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin edits" on public.links for all to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "admin edits" on public.site_settings for update to authenticated
  using ((select private.is_admin())) with check ((select private.is_admin()));

-- Numbers the pages of an episode by the order of ids. Runs with the caller's own permissions.
create function public.admin_order_pages(ep bigint, ids bigint[]) returns void
language sql security invoker set search_path = '' as $$
  update public.pages p set page_number = o.n
  from unnest(ids) with ordinality as o(id, n)
  where p.id = o.id and p.episode_id = ep
$$;

create policy "admin files" on storage.objects for all to authenticated
  using (bucket_id in ('images', 'comic-pages') and (select private.is_admin()))
  with check (bucket_id in ('images', 'comic-pages') and (select private.is_admin()));
update storage.buckets set file_size_limit = 10485760,   -- 10 MB
  allowed_mime_types = array['image/webp', 'image/jpeg', 'image/png']
where id in ('images', 'comic-pages');

-- ---------- managing users ----------

create function public.admin_users(search text default '')
returns table (id uuid, email text, display_name text, role public.user_role, created_at timestamptz, blocked boolean, bought integer[])
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.is_admin() then raise insufficient_privilege using message = 'admins only'; end if;
  return query
    select p.id, u.email::text, p.display_name, p.role, p.created_at, coalesce(u.banned_until > now(), false),
      array(select e.number from public.purchases b join public.episodes e on e.id = b.episode_id
            where b.user_id = p.id and b.status = 'paid' order by e.number)
    from public.profiles p join auth.users u on u.id = p.id
    where strpos(lower(u.email || ' ' || p.display_name), lower(search)) > 0
    order by p.created_at desc limit 200;
end $$;

-- Stops anyone but an admin, and protects admins (the caller included).
create function private.check_managed_user(target uuid) returns void
language plpgsql stable security definer set search_path = '' as $$
begin
  if not private.is_admin() then raise insufficient_privilege using message = 'admins only'; end if;
  if not exists (select 1 from public.profiles where id = target and role <> 'admin') then
    raise exception 'not a user that can be managed';
  end if;
end $$;
revoke execute on function private.check_managed_user from public;

-- A blocked user cannot sign in. Purchases are kept.
create function public.admin_block_user(target uuid, blocked boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_managed_user(target);
  update auth.users set banned_until = case when blocked then now() + interval '100 years' end where id = target;
  if blocked then delete from auth.sessions where user_id = target; end if;
end $$;

-- The records of past sales stay, without the user's name and email.
create function public.admin_delete_user(target uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform private.check_managed_user(target);
  delete from auth.users where id = target;
end $$;

revoke execute on function public.admin_users, public.admin_block_user, public.admin_delete_user,
  public.admin_order_pages from public, anon;
grant execute on function public.admin_users, public.admin_block_user, public.admin_delete_user,
  public.admin_order_pages to authenticated;

commit;
