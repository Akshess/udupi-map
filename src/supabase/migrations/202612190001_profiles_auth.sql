-- Creates the minimum profile contract only when public.profiles is absent.
-- Existing profile tables are left structurally unchanged; the migration checks
-- that they use the standard UUID `id` linked to auth.users before enabling it.
begin;

do $$
begin
  if to_regclass('public.profiles') is null then
    create table public.profiles (
      id uuid primary key references auth.users(id) on delete cascade,
      display_name text,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    );
  elsif not exists (
    select 1
      from information_schema.columns
     where table_schema = 'public'
       and table_name = 'profiles'
       and column_name = 'id'
       and udt_name = 'uuid'
  ) then
    raise exception 'public.profiles exists, but it has no UUID id column. Review its schema before applying Udupi Map profile auth.';
  elsif exists (
    select 1
      from pg_attribute a
      join pg_class t on t.oid = a.attrelid
      join pg_namespace n on n.oid = t.relnamespace
      left join pg_attrdef d on d.adrelid = t.oid and d.adnum = a.attnum
     where n.nspname = 'public'
       and t.relname = 'profiles'
       and a.attnum > 0
       and not a.attisdropped
       and a.attnotnull
       and d.adbin is null
       and a.attname not in ('id', 'email', 'display_name', 'full_name', 'name', 'username', 'avatar_url', 'phone')
  ) then
    raise exception 'public.profiles has required columns not populated by the auth trigger. Review the table dependencies before applying this migration.';
  end if;
end;
$$;

alter table public.profiles enable row level security;
revoke all on public.profiles from public, anon;
grant select, insert, update on public.profiles to authenticated;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'profiles' and policyname = 'profiles_select_self') then
    create policy profiles_select_self on public.profiles for select to authenticated using (id = (select auth.uid()));
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'profiles' and policyname = 'profiles_insert_self') then
    create policy profiles_insert_self on public.profiles for insert to authenticated with check (id = (select auth.uid()));
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'profiles' and policyname = 'profiles_update_self') then
    create policy profiles_update_self on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'profiles' and policyname = 'profiles_limit_select_self') then
    create policy profiles_limit_select_self on public.profiles as restrictive for select to authenticated using (id = (select auth.uid()));
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'profiles' and policyname = 'profiles_limit_insert_self') then
    create policy profiles_limit_insert_self on public.profiles as restrictive for insert to authenticated with check (id = (select auth.uid()));
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'profiles' and policyname = 'profiles_limit_update_self') then
    create policy profiles_limit_update_self on public.profiles as restrictive for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
  end if;
end;
$$;

create or replace function public.udupi_map_handle_new_auth_user_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  profile_values jsonb;
  insert_columns text;
  select_columns text;
begin
  profile_values := jsonb_build_object(
    'id', new.id,
    'email', new.email,
    'display_name', nullif(new.raw_user_meta_data ->> 'display_name', ''),
    'full_name', nullif(new.raw_user_meta_data ->> 'display_name', ''),
    'name', nullif(new.raw_user_meta_data ->> 'display_name', ''),
    'username', nullif(new.raw_user_meta_data ->> 'username', ''),
    'avatar_url', nullif(new.raw_user_meta_data ->> 'avatar_url', ''),
    'phone', nullif(new.raw_user_meta_data ->> 'phone', '')
  );

  select string_agg(format('%I', c.column_name), ', '),
         string_agg(format('(jsonb_populate_record(null::public.profiles, $1)).%I', c.column_name), ', ')
    into insert_columns, select_columns
    from information_schema.columns c
   where c.table_schema = 'public'
     and c.table_name = 'profiles'
     and c.column_name = any(array['id', 'email', 'display_name', 'full_name', 'name', 'username', 'avatar_url', 'phone']);

  execute format(
    'insert into public.profiles (%s) select %s on conflict (id) do nothing',
    insert_columns,
    select_columns
  ) using profile_values;
  return new;
end;
$$;

do $$
begin
  if not exists (select 1 from pg_trigger where tgrelid = 'auth.users'::regclass and tgname = 'udupi_map_create_auth_profile' and not tgisinternal) then
    create trigger udupi_map_create_auth_profile
      after insert on auth.users
      for each row execute procedure public.udupi_map_handle_new_auth_user_profile();
  end if;
end;
$$;

commit;
